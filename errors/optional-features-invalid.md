---
title: "`config/optional-features.json` has something that Ember does not know"
stage: build
messages:
  - text: 'Unknown feature "${key}" found in config/optional-features.json'
    package: "@ember/optional-features"
    versions: ">=0.5.0"
  - text: 'Unsupported value "${key}" for "${key}" found in config/optional-features.json'
    package: "@ember/optional-features"
    versions: ">=0.5.0"
fixes:
  - kind: change-config
    steps: |
      Use only these, with `true` or `false`:

      ```json
      {
        "application-template-wrapper": false,
        "default-async-observers": true,
        "jquery-integration": false,
        "template-only-glimmer-components": true,
        "no-implicit-route-model": true,
        "use-ember-modules": true
      }
      ```

      If a feature from this list is unknown, upgrade `@ember/optional-features`. If it is a feature that Ember has removed, delete the line.
reproductions:
  - packages:
      ember-source: "4.12.4"
      "@ember/optional-features": "2.3.0"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.@ember/optional-features=2.3.0
      npm install --legacy-peer-deps
    files:
      config/optional-features.json: |
        {
          "no-such-feature": true
        }
    run: npx ember build --environment=development
---

Each version of the addon has a fixed list of features.
