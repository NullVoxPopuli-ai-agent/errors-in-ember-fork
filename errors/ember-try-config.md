---
title: "ember-try can't use its config"
stage: test
messages:
  - text: "No ember-try configuration found. Please see the README for configuration options"
    package: "ember-try"
    versions: ">=1.0.0"
  - text: "The `ember try` command requires a scenario name to be specified."
    package: "ember-try"
    versions: ">=0.0.1 <1.0.0"
  - text: "The `ember try` command requires a scenario specified in the ember-try.js config."
    package: "ember-try"
    versions: ">=0.0.1 <0.1.3"
  - text: "The `ember try` command requires a scenario specified in the config file."
    package: "ember-try"
    versions: ">=0.1.3 <0.2.23"
  - text: "The `ember try:one` command requires a scenario name to be specified."
    package: "ember-try"
    versions: ">=0.2.0"
  - text: "The `ember try:one` command requires a scenario specified in the config file."
    package: "ember-try"
    versions: ">=0.2.0 <0.2.23"
  - text: "The `ember try:one` command requires a scenario specified in the config."
    package: "ember-try"
    versions: ">=0.2.23"
  - text: "The `ember try` command requires a scenario specified in the config."
    package: "ember-try"
    versions: ">=0.2.23 <1.0.0"
  - text: "workspaces are currently only supported by Yarn, you must set `useYarn` to true"
    package: "ember-try"
    versions: ">=1.1.0 <4.0.0"
  - text: "workspaces are currently only supported by Yarn, you must set `packageManager` to `yarn`"
    package: "ember-try"
    versions: ">=4.0.0"
  - text: "you must define the `workspaces` property in package.json with at least one workspace to use workspaces with ember-try"
    package: "ember-try"
    versions: ">=1.1.0"
  - text: "[ember-try] bower configuration is no longer supported"
    package: "ember-try"
    versions: ">=2.0.0 <4.0.0"
  - text: "You are using an old version of pnpm that uses wrong resolution mode that violates ember-try expectations. Please either upgrade pnpm or set `resolution-mode` to `highest` in `.npmrc`."
    package: "ember-try"
    versions: ">=4.0.0"
  - text: "${DEPRECATION} The `${oldOption}` config option is deprecated. Please use `packageManager: '${name}'` instead."
    package: "ember-try"
    versions: ">=4.0.0"
    note: "A warning."
  - text: "Detected a `${lockfile}` file. Add `packageManager: '${packageManager}'` to your `config/ember-try.js` configuration file if you want to use ${packageManager} to install dependencies."
    package: "ember-try"
    versions: ">=4.0.0"
    note: "A warning."
  - text: "buildManagerOptions must return an array of options"
    package: "ember-try"
    versions: ">=1.3.0"
fixes:
  - kind: change-config
    steps: |
      Add `config/ember-try.js`:

      ```js
      const getChannelURL = require("ember-source-channel-url");

      module.exports = async function () {
        return {
          packageManager: "pnpm",
          scenarios: [
            { name: "ember-lts-6.4", npm: { devDependencies: { "ember-source": "~6.4.0" } } },
            { name: "ember-release", npm: { devDependencies: { "ember-source": await getChannelURL("release") } } },
          ],
        };
      };
      ```

      Then run `ember try:one ember-lts-6.4`. Newer addons use `@embroider/try` instead, which works without ember-cli.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-try: "4.0.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-try=4.0.0
      npm install --legacy-peer-deps
    files:
      config/ember-try.js: |
        'use strict';

        module.exports = async function () {
          return {
            scenarios: [{ name: 'default', npm: {} }],
          };
        };
    run: "npx ember try:one"
---

`ember-try` installs other versions of a dependency, and runs the tests with each.
