---
title: "Something in the build still loads Ember's AMD files"
stage: build
messages:
  - text: "Your app loaded Ember via a legacy AMD bundle. Opt into loading it from the modern ES modules by setting the use-ember-modules optional feature."
    package: "ember-source"
    versions: ">=6.10.0 <7.0.0"
    note: "A deprecation warning."
  - text: "Your app is using the legacy ember-template-compiler.js AMD bundle. This will be removed in ember-source 7.0. See https://deprecations.emberjs.com/id/using-amd-bundles for more details."
    package: "ember-source"
    versions: ">=6.10.0 <7.0.0"
    note: "Printed during the build."
fixes:
  - kind: pin-dependency
    when: "An addon depends on ember-cli-htmlbars 6 or older"
    package: "ember-cli-htmlbars"
    version: "^7.0.0"
    steps: |
      Every copy has to be 7 or newer, including the ones inside addons. Most v1 addons do not care which version they get.
  - kind: change-config
    when: "You are on the classic build"
    steps: |
      Turn on the optional feature that loads Ember as ES modules:

      ```bash
      npx ember feature:enable use-ember-modules
      ```
  - kind: realign-dependencies
    when: "You are moving to ember-source 7"
    packages:
      "ember-cli-htmlbars": "^7.0.0"
      "ember-cli-babel": "^8.1.0"
      "ember-auto-import": "^2.13.1"
      "@embroider/compat": "^4.1.16"
      "@embroider/core": "^4.4.7"
    steps: |
      These are the first versions that read Ember's ES module template compiler. Upgrade the ones that you have.
---

Older build tools load `ember-template-compiler.js` and `ember.debug.js` as AMD scripts. ember-source 6.10 deprecated those files, and 7.0 no longer has them.
