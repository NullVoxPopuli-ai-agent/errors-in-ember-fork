---
title: "A file or setting is missing after the move to Vite"
stage: build
messages:
  - text: "Could not resolve './config/environment' in app/app.js"
    package: rolldown
    note: "`app/config/environment.js` is missing. Seen with Vite 8."
  - text: "Could not resolve './app/config/environment' in index.html"
    package: rolldown
    note: "The same, in a production build."
  - text: "Could not resolve '../config/environment' in ${path}"
    package: rolldown
    note: "The path is in `node_modules/.embroider/rewritten-packages`. `package.json` has no `exports`. Seen with Vite 8."
  - text: '[MISSING_EXPORT] "start" is not exported by "tests/test-helper.js".'
    package: rolldown
    note: "`tests/test-helper.js` still starts the tests by itself. Seen with Vite 8."
  - text: 'You must use the `@babel/plugin-transform-runtime` plugin when `babelHelpers` is "runtime".'
    package: "@rollup/plugin-babel"
    note: "`babel.config.mjs` is missing."
  - text: 'Rolldown failed to resolve import "@embroider/config-meta-loader" from "${path}/app/config/environment.js".'
    package: vite
    versions: ">=8.0.0"
    note: "`@embroider/config-meta-loader` is not installed."
fixes:
  - kind: change-config
    when: You moved the app by hand
    url: https://github.com/mainmatter/ember-vite-codemod
    steps: |
      Run `npx ember-vite-codemod` in the commit before the move. It makes all of the files and settings below.
  - kind: change-config
    when: "`config/environment` does not resolve from `app/app.js` or `index.html`"
    steps: |
      Add `app/config/environment.js`, with the name of your app. `config/environment.js` stays where it is.

      ```js
      import loadConfigFromMeta from "@embroider/config-meta-loader";

      export default loadConfigFromMeta("my-app");
      ```

      It needs the package `@embroider/config-meta-loader`.
  - kind: change-config
    when: "`config/environment` does not resolve from an addon"
    steps: |
      Add `exports` to `package.json`:

      ```json
      "exports": {
        "./tests/*": "./tests/*",
        "./*": "./app/*"
      }
      ```
  - kind: change-code
    when: "`start` is not exported"
    steps: |
      In `tests/test-helper.js`, put everything after the imports into a function, and export it:

      ```js
      import { start as qunitStart, setupEmberOnerrorValidation } from "ember-qunit";

      export function start() {
        setApplication(Application.create(config.APP));
        setup(QUnit.assert);
        setupEmberOnerrorValidation();
        qunitStart();
      }
      ```
  - kind: change-config
    when: "The message is about `babelHelpers`"
    url: https://github.com/ember-cli/ember-app-blueprint
    steps: |
      Add the `babel.config.mjs` of a new app.
reproductions:
  - title: "`app/config/environment.js` is missing"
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
      rm -r app/config
      npx vite build --mode development
  - title: "`exports` is missing"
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
      npm pkg delete exports
      npx vite build
  - title: "`babel.config.mjs` is missing"
    packages:
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
      "@rollup/plugin-babel": "7.2.1"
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
      npm install --legacy-peer-deps --save-dev @rollup/plugin-babel@7.2.1
      rm babel.config.mjs
      npx vite build
  - title: "`@embroider/config-meta-loader` is missing"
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
      npm uninstall --legacy-peer-deps @embroider/config-meta-loader
      npx vite build
  - title: "A classic `tests/test-helper.js`"
    packages:
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
      ember-source: "3.28.12"
      ember-qunit: "9.3.0"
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
      tests/test-helper.js: |
        import Application from "my-app/app";
        import config from "my-app/config/environment";
        import * as QUnit from "qunit";
        import { setApplication } from "@ember/test-helpers";
        import { setup } from "qunit-dom";
        import { start } from "ember-qunit";

        setApplication(Application.create(config.APP));
        setup(QUnit.assert);
        start();
    run: npx vite build --mode development
related:
  - vite-codemod-requirements
  - embroider-content-for-json-missing
  - could-not-find-module
---

A Vite app has more of its setup in its own files than a classic app, where ember-cli makes them during the build. When one of them is left out, the build stops at the first import that needs it.
