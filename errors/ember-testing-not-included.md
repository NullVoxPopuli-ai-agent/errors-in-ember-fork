---
title: "Code outside the tests uses Ember's test utilities"
stage: boot
messages:
  - text: "Attempted to use test utilities, but `ember-testing` was not included"
    package: "ember-source"
    versions: ">=3.28.0"
    note: "The reports are of apps with `staticEmberSource: true`."
fixes:
  - kind: upgrade-addon
    when: "`ember-data` is older than 4.12, and the error is only in development builds"
    package: "ember-data"
    version: "^4.12.0"
    steps: |
      Then remove the old versions from the lockfile, and install again.
  - kind: change-code
    when: "Your own code uses test utilities"
    steps: |
      Move the import of `@ember/test` or `@ember/test-helpers` into `tests/`. The stack trace names the module that has it.
links:
  - title: "embroider-build/embroider issue 2389"
    url: https://github.com/embroider-build/embroider/issues/2389
---

`@ember/test` is empty until `ember-testing` is loaded, and only the tests page loads it. In the report, the page `/` failed and `/tests` worked, and the update of ember-data from 4.6 to 4.12 fixed it.
