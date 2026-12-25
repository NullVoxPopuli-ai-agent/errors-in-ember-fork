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
---

Each version of the addon has a fixed list of features.
