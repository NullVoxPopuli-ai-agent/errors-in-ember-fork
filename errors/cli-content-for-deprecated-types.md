---
title: "An addon uses a `contentFor` type that is going away"
stage: build
messages:
  - text: "Addon `${addonName}` is using the deprecated `${deprecatedType}` type in its `contentFor` method. Please see the deprecation guide for the correct path forward."
    package: "ember-cli"
    versions: ">=6.3.0"
    note: "A deprecation warning."
fixes:
  - kind: change-config
    when: "The addon is from npm"
    steps: |
      Upgrade the addon to its newest version.
  - kind: change-code
    when: "The addon is yours"
    steps: |
      Export a function from the addon, and let the app call it in `app/app.js` or `app/config/environment.js`.
related:
  - classic-addon-content-for
---

`app-boot`, `app-prefix`, `app-suffix`, `config-module` and others put JavaScript into the app as text. A build with modules has no place for that.
