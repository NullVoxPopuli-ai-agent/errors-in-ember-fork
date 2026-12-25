---
title: "An addon's template plugin makes nodes without a location"
stage: build
messages:
  - text: "Cannot read properties of null (reading 'start')"
    package: "ember-source"
    versions: ">=3.25.0"
    note: "Shown as a `Template Compiler Error`."
  - text: "Cannot read properties of undefined (reading 'start')"
    package: "ember-source"
    versions: ">=3.25.0"
    note: "Shown as a `Template Compiler Error`."
  - text: "Cannot read property 'start' of null"
    package: "ember-source"
    versions: ">=3.25.0"
    note: "With old Node versions."
  - text: "Cannot read property 'start' of undefined"
    package: "ember-source"
    versions: ">=3.25.0"
    note: "With old Node versions."
fixes:
  - kind: migrate-off-addon
    when: "You use `ember-hammertime`"
    package: "ember-hammertime"
    steps: |
      Remove it. It adds the CSS `touch-action` to elements. Write that in your own CSS: `button, a { touch-action: manipulation; }`.
  - kind: migrate-off-addon
    when: "You use `ember-ast-hot-load`"
    package: "ember-ast-hot-load"
    steps: |
      Remove it.
  - kind: change-config
    when: "You use neither"
    steps: |
      Look for other addons that change templates, such as `flexi`. Remove them one by one until the build passes.
related:
  - slice-start-chars-is-not-a-function
  - template-compiler-crash
links:
  - title: "emberjs/ember.js issue 19482"
    url: https://github.com/emberjs/ember.js/issues/19482
  - title: "emberjs/ember.js issue 19496"
    url: https://github.com/emberjs/ember.js/issues/19496
  - title: "emberjs/ember.js issue 20034"
    url: https://github.com/emberjs/ember.js/issues/20034
---

The template in the message is usually correct. A plugin of an addon put a node in it that it made by hand, not with Ember's builder. Since 3.25, the compiler reads the location of every node, and those have none.
