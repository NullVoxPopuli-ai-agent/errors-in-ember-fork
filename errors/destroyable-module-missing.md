---
title: "`@ember/destroyable` does not exist in ember-source older than 3.22"
stage: boot
messages:
  - text: "Could not find module `@ember/destroyable` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli."
fixes:
  - kind: install-polyfill
    when: "You can't upgrade ember-source yet"
    package: "ember-destroyable-polyfill"
    version: "^2.0.3"
    url: "https://github.com/ember-polyfills/ember-destroyable-polyfill"
    steps: |
      Install it in the package that has the import. It rewrites `@ember/destroyable` in classic builds.
  - kind: upgrade-addon
    when: "You can upgrade"
    package: "ember-source"
    version: ">=3.28.0"
    steps: |
      The module is built in from 3.22 on.
---

`registerDestructor`, `isDestroying` and the others came with ember-source 3.22.
