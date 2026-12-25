---
title: "ESLint does not use the Ember parser for `.gjs` and `.gts` files"
stage: lint
messages:
  - text: |-
      To lint Gjs/Gts files please follow the setup guide at https://github.com/ember-cli/eslint-plugin-ember#gtsgjs
      Note that this error can also happen if you have multiple versions of eslint-plugin-ember in your node_modules
    package: ember-eslint-parser
    versions: ">=0.1.0"
fixes:
  - kind: change-config
    when: Another part of the config sets the parser
    steps: |
      In `eslint.config.mjs`, the last item that matches a file decides its parser. Keep `.gjs` and `.gts` out of the items that set a different one:

      ```diff
       {
      -  files: ["**/*.{js,gjs}"],
      +  files: ["**/*.js"],
         languageOptions: { parser: babelParser },
       },
      ```

      `npx eslint --print-config app/templates/application.gjs` shows the parser that ESLint picks.
  - kind: realign-dependencies
    when: There is more than one copy
    packages:
      eslint-plugin-ember: "^12.7.5"
    steps: |
      `pnpm why ember-eslint-parser` or `npm ls ember-eslint-parser` lists the copies. `eslint-plugin-ember` brings the parser along, so remove `ember-eslint-parser` from your own `package.json` if its version differs.
reproductions:
  - packages:
      eslint-plugin-ember: "12.7.5"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D eslint-plugin-ember@12.7.5
    files:
      eslint.config.mjs: |
        import babelParser from "@babel/eslint-parser/experimental-worker";
        import ember from "eslint-plugin-ember/recommended";

        export default [
          ember.configs.base,
          ember.configs.gjs,
          {
            files: ["**/*.{js,gjs}"],
            languageOptions: { parser: babelParser },
          },
        ];
    run: pnpm eslint app/templates/application.gjs
related:
  - gjs-parse-error
links:
  - title: "eslint-plugin-ember: gts and gjs"
    url: https://github.com/ember-cli/eslint-plugin-ember#gtsgjs
---

ESLint can't read `<template>` without `ember-eslint-parser`. The Ember config checks after each file whether that parser ran, and adds this text when it did not. The parser that ran instead often reports a syntax error in the same place.

With two copies, one parses the file and the other one checks, and the second never hears about it.
