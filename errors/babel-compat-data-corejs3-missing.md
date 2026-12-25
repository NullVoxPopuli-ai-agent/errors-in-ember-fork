---
title: "`@babel/preset-env` is too old for the `@babel/compat-data` beside it"
stage: build
messages:
  - text: "Cannot find module '@babel/compat-data/corejs3-shipped-proposals'"
    package: "@babel/preset-env"
fixes:
  - kind: pin-dependency
    package: "@babel/preset-env"
    version: "^7.10.2"
    steps: |
      Install once with the override, remove it, and install again. The lockfile then keeps the new version.
affects:
  - packages:
      "ember-cli": "*"
related:
  - node-version-incompatible
links:
  - title: "ember-cli/ember-cli issue 9235"
    url: https://github.com/ember-cli/ember-cli/issues/9235
---

An old `@babel/preset-env` in the lockfile loads a file in a way that Node 12.17 and newer do not allow.
