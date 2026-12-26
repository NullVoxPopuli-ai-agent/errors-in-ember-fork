---
title: "webpack can't read an image from a v2 addon"
stage: build
messages:
  - text: "Module parse failed: Unexpected character '${character}' (1:0)"
    package: "webpack"
  - text: "You may need an appropriate loader to handle this file type, currently no loaders are configured to process this file. See https://webpack.js.org/concepts#loaders"
    package: "webpack"
    note: "Below it, ember-auto-import says `webpack returned errors to ember-auto-import`."
fixes:
  - kind: change-config
    steps: |
      Tell webpack to treat the files as assets, in `ember-cli-build.js`:

      ```js
      const app = new EmberApp(defaults, {
        autoImport: {
          webpack: {
            module: {
              rules: [{ test: /\.(png|jpe?g|gif|svg|woff2?)$/, type: "asset/resource" }],
            },
          },
        },
      });
      ```
  - kind: change-config
    when: "You plan to do that anyway"
    steps: |
      Move the app to Vite, which imports images without a setting.
reproductions:
  - packages:
      ember-source: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      mkdir -p ../my-lib/dist
      echo '{"name":"my-lib","version":"1.0.0","keywords":["ember-addon"],"exports":{"./*":"./dist/*","./addon-main.js":"./addon-main.cjs"},"dependencies":{"@embroider/addon-shim":"^1.8.9"},"ember-addon":{"version":2,"type":"addon","main":"addon-main.cjs"}}' > ../my-lib/package.json
      echo 'module.exports = require("@embroider/addon-shim").addonV1Shim(__dirname);' > ../my-lib/addon-main.cjs
      echo 'export { default } from "./logo.png";' > ../my-lib/dist/logo.js
      printf '\211PNG\r\n' > ../my-lib/dist/logo.png
      npm pack ../my-lib
      npm install --legacy-peer-deps --save-dev ./my-lib-1.0.0.tgz
    files:
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import logo from 'my-lib/logo.js';

        export default class ApplicationRoute extends Route {
          model() {
            return logo;
          }
        }
    run: npx ember build
related:
  - auto-import-webpack-errors
---

A v2 addon can import an image next to its component. In a classic app, ember-auto-import gives that import to webpack, which only knows JavaScript, JSON and CSS there.
