---
title: "An addon imports a private module of ember-concurrency"
stage: build
messages:
  - text: "an Ember addon is importing a private ember-concurrency module '${moduleName}' that has moved"
    package: "ember-concurrency"
    versions: ">=2.0.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Upgrade the addon to its newest version.
  - kind: change-code
    when: "The import is in your app"
    steps: |
      Import `task`, `timeout`, `waitForEvent` and the others from `ember-concurrency`.
---

The files inside of ember-concurrency moved in version 2.
