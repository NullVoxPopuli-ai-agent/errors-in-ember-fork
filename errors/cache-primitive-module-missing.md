---
title: "`@glimmer/tracking/primitives/cache` does not exist in ember-source older than 3.22"
stage: boot
messages:
  - text: "Could not find module `@glimmer/tracking/primitives/cache` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli."
fixes:
  - kind: install-polyfill
    when: "You can't upgrade ember-source yet"
    package: "ember-cache-primitive-polyfill"
    version: "^1.0.1"
    url: "https://github.com/ember-polyfills/ember-cache-primitive-polyfill"
    steps: |
      Install it in the package that has the import.
  - kind: upgrade-addon
    when: "You can upgrade"
    package: "ember-source"
    version: ">=3.28.0"
    steps: |
      `createCache` and `getValue` are built in from 3.22 on.
related:
  - cached-decorator-misuse
---

Addons such as resources and data libraries use this module to keep the result of a function.
