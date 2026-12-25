---
title: "webpack failed inside ember-auto-import"
stage: build
messages:
  - text: "webpack returned errors to ember-auto-import"
    package: "ember-auto-import"
    versions: ">=0.2.0"
fixes:
  - kind: change-config
    steps: |
      The reason is printed above this line. `Module not found: Can't resolve 'path'` or `'buffer'` means that a package needs a Node module. webpack 5 no longer adds those by itself:

      ```js
      // ember-cli-build.js
      autoImport: {
        webpack: {
          resolve: { fallback: { path: false, buffer: require.resolve("buffer/") } },
        },
      }
      ```

      `false` gives an empty module, which is enough when the code path never runs in a browser.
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
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import 'broken';

        export default class ApplicationRoute extends Route {}
      lib/broken/package.json: |
        {
          "name": "broken",
          "version": "1.0.0",
          "main": "index.js"
        }
      lib/broken/index.js: |
        import './missing';
    run: |
      npm install --legacy-peer-deps ./lib/broken
      npx ember build --environment=development
---

This is a general message. The error from webpack that comes before it has the cause.
