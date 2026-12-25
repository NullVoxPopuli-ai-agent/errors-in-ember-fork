---
title: "ember-scoped-css 1.0 dropped classic builds and webpack"
stage: build
messages:
  - text: 'Package subpath ''./build/ember-classic-support'' is not defined by "exports" in ${path}/ember-scoped-css/package.json'
    package: "node"
    note: "With ember-scoped-css 1.0.0 or newer. The import is in ember-scoped-css-compat, which has no version that fits."
  - text: 'Package subpath ''./build/app-css-loader'' is not defined by "exports" in ${path}/ember-scoped-css/package.json'
    package: "node"
    note: "With ember-scoped-css 1.0.0 or newer. The import is in the webpack config in `ember-cli-build.js`."
fixes:
  - kind: realign-dependencies
    when: "The app has a classic build, or Embroider with webpack"
    packages:
      ember-scoped-css: "0.24.3"
      ember-scoped-css-compat: "^10.2.3"
    steps: |
      These are the last versions that work without Vite. Write the version of ember-scoped-css without `^`, so that it stays there until you move to Vite.
  - kind: change-config
    when: "The app builds with Vite"
    steps: |
      Remove `ember-scoped-css-compat` from `package.json`. ember-scoped-css needs only its Vite and Babel plugins here.

      ```js
      // vite.config.mjs
      import { scopedCSS } from "ember-scoped-css/vite";

      export default defineConfig({
        plugins: [scopedCSS() /* , … */],
      });
      ```

      ```js
      // babel.config.mjs
      import { scopedCSS } from "ember-scoped-css/babel";

      export default {
        plugins: [
          scopedCSS(),
          [
            "babel-plugin-ember-template-compilation",
            { transforms: [scopedCSS.template({}) /* , … */] },
          ],
        ],
      };
      ```
affects:
  - packages:
      ember-scoped-css: ">=1.0.0"
conflicts:
  - packages:
      ember-scoped-css: ">=1.0.0"
      ember-scoped-css-compat: "*"
  - packages:
      ember-scoped-css: ">=1.0.0"
      "@embroider/webpack": "*"
reproductions:
  - title: "A classic build"
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
      ember-scoped-css: "3.5.4"
      ember-scoped-css-compat: "10.2.3"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-scoped-css@3.5.4 ember-scoped-css-compat@10.2.3
    run: npx ember build
  - title: "A Vite app that kept ember-scoped-css-compat"
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      ember-scoped-css: "3.5.4"
      ember-scoped-css-compat: "10.2.3"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-scoped-css@3.5.4 ember-scoped-css-compat@10.2.3
    run: pnpm vite build
related:
  - scoped-css-config-from-another-version
  - scoped-css-app-js-unplugin-removed
links:
  - title: "ember-scoped-css: which versions fit together"
    url: https://github.com/auditboard/ember-scoped-css#compatibility
---

ember-scoped-css 1.0.0 works with Vite and Rollup only. It no longer has the files that ember-scoped-css-compat and a webpack config use.

npm and pnpm do not warn, because ember-scoped-css-compat 10 accepts every ember-scoped-css from 0.18.0. A classic app without ember-scoped-css-compat builds without an error, but its class names and styles stay as you wrote them.
