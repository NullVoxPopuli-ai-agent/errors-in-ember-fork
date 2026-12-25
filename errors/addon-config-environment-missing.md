---
title: "An addon reads the app's config, and the app has none"
stage: runtime
messages:
  - text: "Cannot read properties of undefined (reading 'ember-cli-notifications')"
    package: ember-cli-notifications
    note: "Chrome's wording. Reproduced with 9.1.0. Other addons that read `config:environment` fail the same way, with their own name."
fixes:
  - kind: change-config
    steps: |
      Register the config in `app/app.js` or `app/app.ts`, under the name that the addon looks up:

      ```js
      export default class App extends Application {
        modules = {
          "./config/environment": {
            default: {
              "ember-cli-notifications": { autoClear: true },
            },
          },
          // the import.meta.glob() lines
        };
      }
      ```

      Copy the settings of the addon from the old `config/environment.js`. An empty object is enough when you had none.
reproductions:
  - packages:
      ember-cli-notifications: "9.1.0"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-cli-notifications@9.1.0
    files:
      app/services/notifications.js: |
        export { default } from "ember-cli-notifications/services/notifications";
      app/routes/application.js: |
        import Route from "@ember/routing/route";
        import { service } from "@ember/service";

        export default class ApplicationRoute extends Route {
          @service notifications;

          beforeModel() {
            this.notifications.success("Saved");
          }
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - attempted-to-resolve-nothing-was-found
---

Some addons ask the app for its config with `getOwner(this).resolveRegistration("config:environment")`. An app that builds with `ember-cli` or `@embroider/compat` has that module. An app without them, such as one from ember.nvp, has it only when something registers it. The migration of ember.nvp does that since 2.5.5.
