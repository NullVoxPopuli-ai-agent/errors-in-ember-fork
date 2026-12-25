---
title: "`ember-cli-build.js` or `index.html` is still the one of the classic build"
stage: build
messages:
  - text: "ENOENT: no such file or directory, open '${path}/node_modules/.embroider/content-for.json'"
    package: "@embroider/vite"
    note: "`vite.config.mjs` is new, and everything else is still the classic app."
  - text: "ENOENT: no such file or directory, stat '${path}-funnel_classic_index_html/index.html'"
    package: ember-cli
    note: "`ember-cli-build.js` still returns `app.toTree()`, and `index.html` was moved out of `app`. Reproduced with ember-cli 4.12.3."
  - text: "@embroider/legacy-inspector-support is trying to import from @glimmer/runtime but that is not one of its explicit dependencies"
    package: "@embroider/core"
    note: "`ember-cli-build.js` still returns `app.toTree()`, and the app has both the old and the new HTML files."
  - text: "Using {{rootURL}} in ${path} is no longer supported."
    package: "@embroider/vite"
    note: "A warning. The HTML file still points at the files of the classic build, such as `{{rootURL}}assets/vendor.js`."
  - text: "Uncaught ReferenceError: EmberENV is not defined"
    package: ember-source
    note: "`tests/index.html` still has the classic scripts. The build passes, and `ember test` fails."
fixes:
  - kind: change-config
    when: "A file is missing"
    steps: |
      Build with Embroider in `ember-cli-build.js`:

      ```js
      "use strict";

      const EmberApp = require("ember-cli/lib/broccoli/ember-app");
      const { compatBuild } = require("@embroider/compat");

      module.exports = async function (defaults) {
        const { buildOnce } = await import("@embroider/vite");
        const app = new EmberApp(defaults, {});

        return compatBuild(app, buildOnce);
      };
      ```
  - kind: change-config
    when: "The message is about `{{rootURL}}` or `EmberENV`"
    url: https://github.com/mainmatter/ember-vite-codemod#running-code-replacements-on-indexhtml
    steps: |
      Point `index.html` and `tests/index.html` at the virtual files: `/@embroider/virtual/vendor.js`, `/@embroider/virtual/vendor.css`, `/@embroider/virtual/app.css` and, for the tests, `/@embroider/virtual/test-support.js` and `/@embroider/virtual/test-support.css`. The scripts of the app and the tests become `<script type="module">`.

      `npx ember-vite-codemod` makes all of these changes.
reproductions:
  - title: "A classic `ember-cli-build.js`"
    packages:
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
      ember-source: "3.28.12"
      ember-auto-import: "2.13.2"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=4.12.3 devDependencies.ember-source=3.28.12
      echo '{{outlet}}' > app/templates/application.hbs
      npm install
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6
    files:
      ember-cli-build.js: |
        "use strict";

        const EmberApp = require("ember-cli/lib/broccoli/ember-app");

        module.exports = function (defaults) {
          return new EmberApp(defaults, {}).toTree();
        };
    run: |
      npm install --legacy-peer-deps --save-dev ember-auto-import@2.13.2 webpack@5
      npx vite build
  - title: "Only `vite.config.mjs` was added"
    packages:
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
      ember-source: "3.28.12"
      ember-cli: "3.28.6"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch
      npm install --legacy-peer-deps --save-dev ember-source@3.28.12 @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6 @rollup/plugin-babel@7.2.1
    files:
      vite.config.mjs: |
        import { defineConfig } from 'vite';
        import { extensions, classicEmberSupport, ember } from '@embroider/vite';
        import { babel } from '@rollup/plugin-babel';

        export default defineConfig({
          plugins: [
            classicEmberSupport(),
            ember(),
            babel({
              babelHelpers: 'runtime',
              extensions,
            }),
          ],
        });
    run: npx vite build --mode development
  - title: "A classic `tests/index.html`"
    packages:
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=4.12.3 devDependencies.ember-source=3.28.12
      echo '{{outlet}}' > app/templates/application.hbs
      npm install
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6
    run: |
      (cd .. && npx --yes ember-cli@3.28.6 new my-app --dir classic --skip-git --skip-npm --lang en)
      cp ../classic/tests/index.html tests/index.html
      npx vite build --mode development
      npx ember test --path dist
related:
  - vite-codemod-requirements
  - ember-cli-build-promise-not-a-broccoli-node
  - vite-migration-step-missing
---

`@embroider/compat` writes `content-for.json` during its part of the build, and `@embroider/vite` reads it to fill in `{{content-for}}`. Without `compatBuild`, ember-cli makes a classic build and the file never appears.
