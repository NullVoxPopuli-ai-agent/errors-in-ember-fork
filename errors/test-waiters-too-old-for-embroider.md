---
title: "`@ember/test-waiters` is too old for Embroider"
stage: build
messages:
  - text: "@ember/test-waiters cannot work safely under embroider before version 3.0.2 due to https://github.com/emberjs/ember-test-waiters/pull/388. You have a copy at version ${version}."
    package: "@embroider/compat"
    versions: ">=3.0.0"
fixes:
  - kind: pin-dependency
    package: "@ember/test-waiters"
    version: "^4.1.1"
    steps: |
      Many addons bring their own copy of `@ember/test-waiters`. An override gives all of them the same one.
conflicts:
  - packages:
      "@ember/test-waiters": "<3.0.2"
      "@embroider/compat": ">=3.0.0"
---

Versions before 3.0.2 look at the module name to find out who made a waiter. Embroider changes those names, so two waiters can end up as one, and tests stop waiting.
