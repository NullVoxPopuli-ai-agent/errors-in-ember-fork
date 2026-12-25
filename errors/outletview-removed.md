---
title: "The private `OutletView` was removed"
stage: test
messages:
  - text: |-
      The private OutletView API has been removed. Use `renderComponent` from `@ember/renderer` instead.
      See https://rfcs.emberjs.com/id/1099-rendercomponent/ for usage and examples.
      If you see this error in tests, ensure you are using `@ember/test-helpers` >= v5.5.1.
    package: "ember-source"
    versions: ">=7.5.0"
fixes:
  - kind: realign-dependencies
    when: "It happens in tests"
    packages:
      "ember-source": "^7.5.0"
      "@ember/test-helpers": "^5.5.1"
    steps: |
      Upgrade `@ember/test-helpers`. Older versions render through `OutletView`.
  - kind: change-code
    when: "It happens in the app"
    steps: |
      Use `renderComponent` from `@ember/renderer`.
links:
  - title: "RFC 1099, renderComponent"
    url: https://github.com/emberjs/rfcs/blob/master/text/1099-renderComponent.md
---

`OutletView` was never public, but test helpers and some addons used it to render into an element. ember-source 7.5 removed it.
