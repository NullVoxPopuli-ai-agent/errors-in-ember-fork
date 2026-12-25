---
title: "ember-cli does not know a blueprint"
stage: install
messages:
  - text: "Unknown blueprint: ${name}"
    package: "ember-cli"
    versions: ">=0.0.47 <7.2.0"
  - text: "The package '${packageName}' is not a valid Ember CLI blueprint."
    package: "ember-cli"
    versions: ">=2.13.0 <7.2.0"
  - text: 'The package ''${packageName}'' is not a valid Ember CLI blueprint. The package.json keywords list must include "ember-blueprint".'
    package: "ember-cli"
    versions: ">=7.2.0"
  - text: "The package '${packageName}' was not found in the npm registry."
    package: "ember-cli"
    versions: ">=2.13.0"
  - text: "The `ember destroy` command requires a blueprint name to be specified. For more details, use `ember help`."
    package: "ember-cli"
    versions: ">=0.0.47"
  - text: "The `ember generate` command requires a blueprint name to be specified. For more details, use `ember help`."
    package: "ember-cli"
    versions: ">=0.0.47 <4.3.0"
  - text: "The `ember generate` command requires a blueprint name to be specified. For more details, use `ember help`"
    package: "ember-cli"
    versions: ">=4.3.0"
  - text: "Install failed. Could not find addon with name: ${givenName}"
    package: "ember-cli"
    versions: ">=0.1.15"
fixes:
  - kind: change-config
    steps: |
      `ember generate --help` lists what you have. `component`, `route`, `service` and the like come from `ember-source`, and `model`, `adapter` and `serializer` come from `ember-data`. If they are missing, that package is not installed.

      For `ember new -b <name>`, use the full name of the package, such as `@ember/app-blueprint`. The package needs `ember-blueprint` in `keywords`.
reproductions:
  - title: "Unknown blueprint: ${name}"
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    run: npx ember generate componnet cart
  - title: "The package '${packageName}' is not a valid Ember CLI blueprint."
    packages:
      ember-cli: "7.5.0"
    project: |
      mkdir work
      cd work
    run: npx -y ember-cli@7.5.0 new my-app --blueprint is-odd --skip-git
---

Blueprints come from ember-cli, from the addons of the app, and from its `blueprints` folder.
