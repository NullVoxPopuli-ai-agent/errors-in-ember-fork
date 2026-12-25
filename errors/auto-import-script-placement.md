---
title: "ember-auto-import can't find where to put its scripts"
stage: build
messages:
  - text: "ember-auto-import could not find a place to insert app scripts in ${filename}."
    package: "ember-auto-import"
    versions: ">=1.12.0"
  - text: "ember-auto-import could not find a place to insert app styles in ${filename}."
    package: "ember-auto-import"
    versions: ">=1.12.0"
  - text: 'ember-auto-import cannot find <${insertScriptsAt} entrypoint="${bundleName}"> in ${filename}.'
    package: "ember-auto-import"
    versions: ">=1.12.0 <2.0.0 || >=2.1.0 <2.7.4"
  - text: 'ember-auto-import cannot find <${insertScriptsAt} entrypoint="app"> in ${filename}.'
    package: "ember-auto-import"
    versions: ">=2.7.4"
  - text: "<${tagName}/> element in ${filename} is missing required entrypoint attribute"
    package: "ember-auto-import"
    versions: ">=1.12.0 <2.0.0 || >=2.1.0"
fixes:
  - kind: change-config
    steps: |
      Check that `app/index.html` and `tests/index.html` still load `{{rootURL}}assets/vendor.js` and `{{rootURL}}assets/<app>.js`. If you load them in another way, name the place:

      ```js
      // ember-cli-build.js
      autoImport: { insertScriptsAt: "auto-import-script" }
      ```

      ```html
      <auto-import-script entrypoint="app"></auto-import-script>
      <auto-import-script entrypoint="tests"></auto-import-script>
      ```

      Use `insertStylesAt` for styles.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-auto-import: "2.13.2"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-auto-import=2.13.2
      npm install --legacy-peer-deps
    files:
      ember-cli-build.js: |
        'use strict';

        const EmberApp = require('ember-cli/lib/broccoli/ember-app');

        module.exports = function (defaults) {
          const app = new EmberApp(defaults, {
            autoImport: { insertScriptsAt: 'auto-import-scripts' },
          });

          return app.toTree();
        };
    run: npx ember build --environment=development
---

`ember-auto-import` adds its own files to the page, next to `vendor.js` and the app's script.
