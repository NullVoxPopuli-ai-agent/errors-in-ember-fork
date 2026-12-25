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
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-resolver: "12.0.1"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-resolver=12.0.1
      npm install --legacy-peer-deps
    files:
      app/app.js: |
        import Application from '@ember/application';
        import Resolver from 'ember-resolver';
        import loadInitializers from 'ember-load-initializers';
        import config from 'my-app/config/environment';

        export default class App extends Application {
          Resolver = Resolver;
        }

        loadInitializers(App, config.modulePrefix);
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

The resolver puts `modulePrefix` before each path that it looks up, as in `my-app/services/cart`.
