---
title: "Babel handles decorators and class properties in the wrong order"
stage: runtime
messages:
  - text: "Decorating class property failed. Please ensure that proposal-class-properties is enabled and runs after the decorators transform."
    package: "@babel/helpers"
fixes:
  - kind: upgrade-addon
    when: "Your app uses ember-cli-babel 7.26.7 to 7.26.9"
    package: "ember-cli-babel"
    version: "^7.26.10"
    steps: |
      Addons have their own copy, so run `npm update ember-cli-babel`, `yarn upgrade ember-cli-babel` or `pnpm update -r ember-cli-babel` too.
  - kind: change-config
    when: "You have your own Babel config"
    steps: |
      Put the decorators plugin before the class properties plugin in the Babel config.
related:
  - babel-loose-mode-mismatch
  - decorator-metadata-missing
links:
  - title: "ember-cli/ember-cli issue 9732"
    url: https://github.com/ember-cli/ember-cli/issues/9732
---

A decorator such as `@service` replaces the property, so it has to run first. ember-cli-babel 7.26.7 changed the plugins and broke this. Version 7.26.8 took the change back, and 7.26.9 and 7.26.10 repaired it.
