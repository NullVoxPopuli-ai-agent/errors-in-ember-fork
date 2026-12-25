---
title: "A v2 addon has an older `@embroider/addon-shim` than the v2 addon it depends on"
stage: build
messages:
  - text: "this.parent.registerV2Addon is not a function"
    package: "@embroider/addon-shim"
fixes:
  - kind: pin-dependency
    package: "@embroider/addon-shim"
    version: "^1.0.0"
    steps: |
      First update the addon that depends on the other one, because its release may already have a newer `@embroider/addon-shim`. `pnpm why @embroider/addon-shim` shows who has the old copy.
related:
  - invalid-v2-addon-metadata
  - v2-addon-needs-auto-import
links:
  - title: "embroider-build/embroider issue 1108"
    url: https://github.com/embroider-build/embroider/issues/1108
---

In a classic build, a v2 addon registers itself with its parent through `@embroider/addon-shim`. When the parent is a v2 addon with a shim older than 0.50, the parent does not have the method that the newer shim calls.
