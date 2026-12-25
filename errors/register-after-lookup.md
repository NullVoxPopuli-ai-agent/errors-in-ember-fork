---
title: "A class was registered after Ember already used it"
stage: runtime
messages:
  - text: "Cannot re-register: '${fullName}', as it has already been resolved."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Attempting to register an unknown factory: '${fullName}'"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "fullName must be a proper full name"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected a proper full name, given '${key}'"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Attempting to inject an unknown injection: '${fullName}'"
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Register the replacement at the start of the test, before `render`, `visit` or any `lookup`.

      ```js
      hooks.beforeEach(function () {
        this.owner.register("service:session", FakeSession);
      });
      ```

      The name has the form `type:name`, such as `service:session`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/routes/application.js: |
        import Route from "@ember/routing/route";
        import Service from "@ember/service";
        import { getOwner } from "@ember/owner";

        export default class ApplicationRoute extends Route {
          beforeModel() {
            const owner = getOwner(this);

            owner.register("service:cart", class extends Service {});
            owner.lookup("service:cart");
            owner.register("service:cart", class extends Service {});
          }
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Once Ember has created a service, everything that uses it holds that object. A later registration could not reach them, so Ember refuses it.
