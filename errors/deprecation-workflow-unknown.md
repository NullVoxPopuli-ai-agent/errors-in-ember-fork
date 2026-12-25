---
title: "The console is full of deprecation warnings"
stage: runtime
messages:
  - text: "DEPRECATION: ${message}"
    package: "ember-cli-deprecation-workflow"
    versions: ">=0.1.6"
    note: "A warning."
  - text: "To avoid console overflow, this deprecation will not be logged any more in this run."
    package: "ember-cli-deprecation-workflow"
    versions: ">=2.0.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Turn known warnings off, and fix them one at a time.

      ```js
      // app/deprecation-workflow.js
      import setupDeprecationWorkflow from "ember-cli-deprecation-workflow";

      setupDeprecationWorkflow({
        throwOnUnhandled: true,
        workflow: [{ handler: "silence", matchId: "importing-inject-from-ember-service" }],
      });
      ```

      Run `deprecationWorkflow.flushDeprecations()` in the browser's console to get a list of everything that appeared.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli-deprecation-workflow: "2.2.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli-deprecation-workflow=2.2.0
      npm install --legacy-peer-deps
    files:
      app/app.js: |
        import Application from '@ember/application';
        import Resolver from 'ember-resolver';
        import loadInitializers from 'ember-load-initializers';
        import config from 'my-app/config/environment';

        export default class App extends Application {
          modulePrefix = config.modulePrefix;
          podModulePrefix = config.podModulePrefix;
          Resolver = Resolver;
        }

        loadInitializers(App, config.modulePrefix);
      config/deprecation-workflow.js: |
        self.deprecationWorkflow = self.deprecationWorkflow || {};
        self.deprecationWorkflow.config = {
          workflow: [],
        };
      app/instance-initializers/run.js: |
        import { deprecate } from '@ember/debug';

        export function initialize() {
          for (let i = 0; i < 200; i++) {
            deprecate('Use the new cart', false, {
              id: 'cart',
              for: 'my-app',
              since: { available: '1.0.0', enabled: '1.0.0' },
              until: '2.0.0',
            });
          }
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

A deprecation still works today, and stops working in the version that its `until` names. Search this site for the text or the id of each one.
