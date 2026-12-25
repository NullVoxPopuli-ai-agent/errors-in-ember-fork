---
title: "ember-data 4 does not work with `@embroider/macros` 1.17"
stage: boot
messages:
  - text: "Class extends value undefined is not a constructor or null"
    package: "@ember-data/model"
    note: "The text of the browser. The stack trace starts in a file of ember-data, such as `has-many`."
fixes:
  - kind: pin-dependency
    package: "@embroider/macros"
    version: "~1.16.0"
    steps: |
      Also pin `@embroider/addon-shim` to `~1.9.0`. Use both only for the packages that ask for `^1`, and try to remove them when you update ember-data.
affects:
  - packages:
      "ember-data": ">=4.0.0 <5.0.0"
  - packages:
      "@ember-data/model": ">=4.0.0 <5.0.0"
related:
  - macros-dependency-satisfies
links:
  - title: "Forum: Dependency tree issue"
    url: https://discuss.emberjs.com/t/21573
---

The app did not change, but a new release of `@embroider/macros` came in through ember-data, because it accepts every 1.x. These versions come from a maintainer of ember-data. Reported with ember-source 4.12 in April 2025.
