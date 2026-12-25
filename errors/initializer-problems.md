---
title: "An initializer is defined twice or incompletely"
stage: boot
messages:
  - text: "The ${humanName} '${initializerName}' has already been registered"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "An ${humanName} cannot be registered without an initialize function"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "An ${humanName} cannot be registered without a name property"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "No application initializer named '${name}'"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "No instance initializer named '${name}'"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "${moduleName} must export an initializer."
    package: "ember-load-initializers"
    versions: ">=0.5.0"
  - text: "${moduleName} must have a default export"
    package: "ember-load-initializers"
    versions: ">=2.1.2"
fixes:
  - kind: change-code
    steps: |
      Each file in `app/initializers` and `app/instance-initializers` exports one object by default, with its own `name`.

      ```js
      export function initialize(application) {}

      export default { name: "analytics", after: "session", initialize };
      ```

      If the name in the message is not from your app, two addons use the same name, or an addon is installed twice. Check with `pnpm why`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/app.js: |
        import Application from "@ember/application";

        export default class App extends Application {
          modules = {
            ...import.meta.glob("./router.*", { eager: true }),
            ...import.meta.glob("./templates/**/*", { eager: true }),
          };
        }

        App.initializer({ name: "one", initialize() {} });
        App.initializer({ name: "one", initialize() {} });
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Ember orders initializers by name. It needs one name for each, and `before` and `after` must point to names that exist.
