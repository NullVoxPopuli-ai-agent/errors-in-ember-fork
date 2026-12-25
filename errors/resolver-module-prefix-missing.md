---
title: "`modulePrefix` is not set"
stage: boot
messages:
  - text: "`modulePrefix` must be defined"
    package: "ember-resolver"
    versions: ">=2.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-config
    steps: |
      Set it in `config/environment.js` to the name of the app, and pass it in `app/app.js`:

      ```js
      export default class App extends Application {
        modulePrefix = config.modulePrefix;
        podModulePrefix = config.podModulePrefix;
        Resolver = Resolver;
      }
      ```
---

The resolver puts `modulePrefix` before each path that it looks up, as in `my-app/services/cart`.
