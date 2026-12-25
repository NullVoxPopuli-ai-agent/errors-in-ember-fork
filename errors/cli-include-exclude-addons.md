---
title: "An `addons` build option names an addon that is not there"
stage: build
messages:
  - text: 'Addon "${addonName}" defined in blacklist is not found'
    package: "ember-cli"
    versions: ">=2.3.0 <4.0.0"
  - text: 'Addon "${addonName}" defined in whitelist is not found'
    package: "ember-cli"
    versions: ">=2.3.0 <4.0.0"
  - text: 'Addon "${addonName}" defined in "blacklist" is not found'
    package: "ember-cli"
    versions: ">=4.0.0 <5.0.0"
  - text: 'Addon "${addonName}" defined in "exclude" is not found'
    package: "ember-cli"
    versions: ">=4.0.0"
  - text: 'Addon "${addonName}" defined in "whitelist" is not found'
    package: "ember-cli"
    versions: ">=4.0.0 <5.0.0"
  - text: 'Addon "${addonName}" defined in "include" is not found'
    package: "ember-cli"
    versions: ">=4.0.0"
  - text: 'Specifying both "blacklist" and "exclude" is not supported. Please use only one.'
    package: "ember-cli"
    versions: ">=4.0.0 <5.0.0"
  - text: 'Specifying both "whitelist" and "include" is not supported. Please use only one.'
    package: "ember-cli"
    versions: ">=4.0.0 <5.0.0"
  - text: "Using the `addons.blacklist` build option is deprecated. Please use `addons.exclude` instead."
    package: "ember-cli"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-cli.blacklist-whitelist-build-options`."
  - text: "Using the `addons.whitelist` build option is deprecated. Please use `addons.include` instead."
    package: "ember-cli"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-cli.blacklist-whitelist-build-options`."
  - text: |-
      [ember-cli] addon bundle caching is disabled for apps that specify an addon `whitelist`

      All addons using bundle caching:
      ${getPathsToAddonsOptedIn}
    package: "ember-cli"
    versions: ">=3.28.0 <4.0.0"
  - text: |-
      [ember-cli] addon bundle caching is disabled for apps that specify an addon `blacklist`

      All addons using bundle caching:
      ${getPathsToAddonsOptedIn}
    package: "ember-cli"
    versions: ">=3.28.0 <4.0.0"
  - text: |-
      [ember-cli] addon bundle caching is disabled for apps that specify an addon "whitelist"

      All addons using bundle caching:
      ${getPathsToAddonsOptedIn}
    package: "ember-cli"
    versions: ">=4.0.0 <5.0.0"
  - text: |-
      [ember-cli] addon bundle caching is disabled for apps that specify an addon "include"

      All addons using bundle caching:
      ${getPathsToAddonsOptedIn}
    package: "ember-cli"
    versions: ">=4.0.0"
  - text: |-
      [ember-cli] addon bundle caching is disabled for apps that specify an addon "blacklist"

      All addons using bundle caching:
      ${getPathsToAddonsOptedIn}
    package: "ember-cli"
    versions: ">=4.0.0 <5.0.0"
  - text: |-
      [ember-cli] addon bundle caching is disabled for apps that specify an addon "exclude"

      All addons using bundle caching:
      ${getPathsToAddonsOptedIn}
    package: "ember-cli"
    versions: ">=4.0.0"
fixes:
  - kind: change-config
    steps: |
      ```diff
       new EmberApp(defaults, {
         addons: {
      -    blacklist: ["ember-old-addon"],
      +    exclude: ["ember-old-addon"],
         },
       });
      ```

      Remove names of addons that you no longer have. `whitelist` is now `include`.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    files:
      ember-cli-build.js: |
        'use strict';

        const EmberApp = require('ember-cli/lib/broccoli/ember-app');

        module.exports = function (defaults) {
          const app = new EmberApp(defaults, {
            addons: { exclude: ['my-addon'] },
          });

          return app.toTree();
        };
    run: npx ember build --environment=development
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-cli-blacklist-whitelist-build-options
---

ember-cli 4.5 renamed both options, and 5.0 removed the old names.
