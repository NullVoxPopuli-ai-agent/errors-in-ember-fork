---
title: "An old `@embroider/macros` can't read the config of an addon"
stage: build
messages:
  - text: '@babel/template placeholder "${name}": Expected string substitution'
    package: "@babel/template"
    note: "The name is a key of a config, such as `APP`."
fixes:
  - kind: pin-dependency
    package: "@embroider/macros"
    version: "^1.0.0"
    steps: |
      Find the addons that bring an old copy with `pnpm why @embroider/macros`, and update them first. Use the override only for an addon that has no newer release.
related:
  - macros-config-finalized
links:
  - title: "embroider-build/embroider issue 1077"
    url: https://github.com/embroider-build/embroider/issues/1077
  - title: "embroider-build/embroider issue 1573"
    url: https://github.com/embroider-build/embroider/issues/1573
---

Several copies of `@embroider/macros` share one config. When a new copy, for example the one of `ember-get-config` 1.0, stores a value, a copy older than 0.50.1 can fail to write that value into the code.
