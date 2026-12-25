---
title: "The app has no `modules` for the strict resolver"
stage: boot
messages:
  - text: "<Application#modules> must be set when using the StrictResolver"
    package: "ember-source"
    versions: ">=7.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Set `modules` in the application class.

      ```js
      import Application from "@ember/application";

      export default class App extends Application {
        modules = {
          ...import.meta.glob("./router.js", { eager: true }),
          ...import.meta.glob("./services/**/*.js", { eager: true }),
          ...import.meta.glob("./templates/**/*.gjs", { eager: true }),
        };
      }
      ```
---

Without `ember-resolver`, Ember finds routes, services and templates only in the `modules` that you list.
