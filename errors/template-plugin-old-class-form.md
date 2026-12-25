---
title: "An addon has a template plugin in the old class form"
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'visitor')"
    package: "ember-source"
    note: "Shown as a `Template Compiler Error`."
  - text: "Cannot read property 'visitor' of undefined"
    package: "ember-source"
    note: "With old Node versions."
fixes:
  - kind: migrate-off-addon
    when: "You use `ember-cli-template-lint`"
    package: "ember-cli-template-lint"
    replacement: "ember-template-lint"
    steps: |
      Run the linter as a script, not in the build: `"lint:hbs": "ember-template-lint ."`.
  - kind: upgrade-addon
    package: "ember-cli-htmlbars"
    version: "^6.0.0"
    steps: |
      Reinstall without the old lockfile entries, so that addons do not keep an older copy.
  - kind: change-code
    when: "The plugin is yours"
    steps: |
      Return an object with a `visitor`:

      ```js
      module.exports = function myPlugin(env) {
        return {
          name: "my-plugin",
          visitor: { ElementNode(node) {} },
        };
      };
      ```
related:
  - template-plugin-without-location
links:
  - title: "emberjs/ember.js issue 19724"
    url: https://github.com/emberjs/ember.js/issues/19724
---

Template plugins used to be classes with a `transform` method. Ember now only takes functions that return a `visitor`. `ember-cp-validations` was reported too.
