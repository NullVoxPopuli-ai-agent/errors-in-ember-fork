---
title: "ESLint: the decorators plugin requires a `version`"
stage: lint
messages:
  - text: "Parsing error: [BABEL] ${path}: The decorators plugin requires a 'version' option, whose value must be one of: '2023-11' or 'legacy'."
    package: "@babel/plugin-proposal-decorators"
    versions: ">=8.0.0"
fixes:
  - kind: change-config
    steps: |
      In the ESLint config, replace `decoratorsBeforeExport` by a version. Ember decorators are the legacy ones:

      ```diff
       babelOptions: {
         plugins: [
      -    ["@babel/plugin-proposal-decorators", { decoratorsBeforeExport: true }],
      +    ["@babel/plugin-proposal-decorators", { version: "legacy" }],
         ],
       },
      ```
  - kind: realign-dependencies
    when: "You did not mean to upgrade Babel"
    packages:
      "@babel/core": "^7.29.17"
      "@babel/eslint-parser": "^7.29.17"
      "@babel/plugin-proposal-decorators": "^7.29.0"
    steps: |
      Go back to Babel 7, which guesses the version.
affects:
  - packages:
      "@babel/core": ">=8.0.0"
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@babel/core": "8.1.9"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 @babel/core@8.1.9 @babel/eslint-parser@8 @babel/plugin-proposal-decorators@8
    files:
      babel.config.mjs: |
        export default {};
      eslint.config.mjs: |
        import babelParser from "@babel/eslint-parser";

        export default [
          {
            files: ["**/*.js"],
            languageOptions: {
              parser: babelParser,
              parserOptions: {
                requireConfigFile: false,
                babelOptions: {
                  plugins: [["@babel/plugin-proposal-decorators", { decoratorsBeforeExport: true }]],
                },
              },
            },
          },
        ];
    run: pnpm eslint app
related:
  - babel-8-with-babel-7-plugins
  - eslint-babel-parser-without-worker
---

The ESLint config of older Ember blueprints passes the decorators plugin to the parser without a version. Babel 7 accepts that, and Babel 8 does not.

ESLint reports it once for each file, so one line in the config can look like hundreds of errors.
