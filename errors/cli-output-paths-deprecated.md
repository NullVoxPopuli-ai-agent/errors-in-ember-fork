---
title: "The `outputPaths` build option is deprecated"
stage: build
messages:
  - text: "Using the `outputPaths` build option is deprecated, as output paths will no longer be predetermined under Embroider."
    package: "ember-cli"
    versions: ">=5.3.0 <6.3.0"
    note: "A deprecation warning, with the id `ember-cli.outputPaths-build-option`."
  - text: "Style file cannot have the name of the application - ${name}"
    package: "ember-cli"
    versions: ">=0.2.7 <3.1.0"
fixes:
  - kind: change-config
    steps: |
      Remove `outputPaths` from `ember-cli-build.js`. To get more than one stylesheet, import each from the app's JavaScript, or link it in `index.html` with Vite.

      Links to `assets/<app>.js` from outside of the app have to read the real name from the built `index.html`.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    files:
      ember-cli-build.js: |
        'use strict';

        const EmberApp = require('ember-cli/lib/broccoli/ember-app');

        module.exports = function (defaults) {
          const app = new EmberApp(defaults, {
            outputPaths: { app: { js: '/assets/main.js' } },
          });

          return app.toTree();
        };
    run: npx ember build --environment=development
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-cli.outputPaths-build-option
---

With Vite, the bundler chooses the names of the files.
