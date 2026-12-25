---
title: "Something runs Babel synchronously, but the template compiler plugin is asynchronous"
stage: build
messages:
  - text: '[BABEL] unknown file: You appear to be using an async plugin/preset, but Babel has been called synchronously (While processing: "${path}")'
    package: "@babel/core"
    note: "Reproduced with ember-composable-helpers 5.0.0 and @babel/core 7.29. The stack trace names the addon: `ember-composable-helpers/lib/strip-bad-reexports.js`."
  - text: 'Parsing error: [BABEL] ${path}: You appear to be using an async plugin/preset, but Babel has been called synchronously (While processing: "${plugin}")'
    package: "@babel/eslint-parser"
    note: "From ESLint, for every `.js` file. The plugin is `babel-plugin-ember-template-compilation` 3 or newer."
  - text: '[BABEL] ${path}: You appear to be using an async plugin/preset, but Babel has been called synchronously (While processing: "${plugin}")'
    package: "ember-cli-babel"
    versions: "<8.0.0"
    note: "In a classic build, when `babel-plugin-ember-template-compilation` is pinned to 3 or newer."
fixes:
  - kind: migrate-off-addon
    when: "The stack trace names `ember-composable-helpers`"
    package: ember-composable-helpers
    replacement: "@nullvoxpopuli/ember-composable-helpers"
    url: https://github.com/NullVoxPopuli/ember-composable-helpers
    steps: |
      Install the replacement, and import each helper from it.
  - kind: change-code
    when: The stack trace names another addon
    steps: |
      Upgrade or replace the addon. A pin of `ember-cli-htmlbars` does not help.
  - kind: change-config
    when: The error comes from ESLint
    steps: |
      Use the parser that runs Babel in a worker. In `eslint.config.mjs`:

      ```diff
      -import babelParser from "@babel/eslint-parser";
      +import babelParser from "@babel/eslint-parser/experimental-worker";
      ```
  - kind: upgrade-addon
    when: "A classic build with `ember-cli-babel` 7"
    package: ember-cli-babel
    version: "^8.3.2"
    steps: |
      Version 8 runs Babel asynchronously. Every copy has to be 8, also the ones inside addons.

      Or remove the pin of `babel-plugin-ember-template-compilation`. `ember-cli-htmlbars` 6 and 7 ask for version 2 of it, which is synchronous.
reproductions:
  - packages:
      ember-composable-helpers: "5.0.0"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-composable-helpers@5.0.0
    run: pnpm vite build
  - title: ESLint
    packages:
      babel-plugin-ember-template-compilation: "4.0.2"
      ember-source: "6.8.4"
    project: |
      npx --yes ember-cli@6.8.0 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-source@6.8.4 babel-plugin-ember-template-compilation@4.0.2
    run: npx eslint app
  - title: "A pin in a classic app with `ember-cli-babel` 7"
    packages:
      babel-plugin-ember-template-compilation: "3.0.1"
      ember-cli-babel: "7.26.11"
      ember-cli-htmlbars: "6.3.0"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --lang en --skip-git
      cd my-app
      npm pkg set overrides.babel-plugin-ember-template-compilation=3.0.1
      rm -rf node_modules package-lock.json
      npm install --save-dev ember-source@3.28.12 ember-cli-babel@7.26.11 ember-cli-htmlbars@6.3.0
    files:
      app/components/my-button.hbs: |
        <button type="button">{{@label}}</button>
    run: npx ember build
related:
  - embroider-vite-prebuild-failed
---

`ember-composable-helpers` 5 calls Babel by itself while it builds. Babel then also loads the `babel.config.mjs` of the app, which has the asynchronous plugin that compiles templates. The addon used the synchronous Babel API, so Babel stops.

The error from the addon appears with Vite apps, because older apps had no Babel config file of their own.

`babel-plugin-ember-template-compilation` became asynchronous in version 3. ESLint and the Babel worker of `ember-cli-babel` 7 also use the synchronous API, so they fail the same way.
