---
title: "`@embroider/router` needs a newer `ember-resolver`"
stage: build
messages:
  - text: "This version of @embroider/router requires ember-resolver >= 13.1.0"
    package: "@embroider/router"
    versions: ">=3.0.0"
fixes:
  - kind: realign-dependencies
    packages:
      "@embroider/router": ">=3.0.6"
      "ember-resolver": "^13.3.0"
    steps: |
      Upgrade `ember-resolver` in the app.
conflicts:
  - packages:
      "@embroider/router": ">=3.0.0"
      ember-resolver: "<13.1.0"
---

The router hands lazily loaded routes to the resolver with `addModules`, which `ember-resolver` has since 13.1.
