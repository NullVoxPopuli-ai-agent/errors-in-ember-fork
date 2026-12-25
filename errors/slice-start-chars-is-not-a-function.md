---
title: "An addon's template plugin is too old for Ember 3.25"
stage: build
messages:
  - text: "loc$$1.sliceStartChars is not a function"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "loc.sliceStartChars is not a function"
    package: "ember-source"
    versions: ">=3.25.0"
fixes:
  - kind: migrate-off-addon
    when: "You use `ember-font-awesome`"
    package: "ember-font-awesome"
    replacement: "@fortawesome/ember-fontawesome"
    steps: |
      It depends on `ember-ast-helpers`, which has the old call. Replace `{{fa-icon "star"}}` with the `<FaIcon>` component.
  - kind: upgrade-addon
    when: "You use `ember-popper`, `ember-attacher` or `ember-bootstrap`"
    package: "ember-popper"
    version: ">=0.11.3"
    steps: |
      Update the addon that brings it: `ember-attacher` to 1.3.0 or newer, or `ember-bootstrap` to 4.9.0 or newer.
  - kind: change-code
    when: "The plugin is yours"
    steps: |
      Use the new form of the builder: `b.element("div", { attrs, modifiers, children, loc })`.
related:
  - template-plugin-without-location
links:
  - title: "emberjs/ember.js issue 19432"
    url: https://github.com/emberjs/ember.js/issues/19432
---

Some addons change templates with a plugin while they compile. Ember 3.25 changed how such a plugin makes an element, and the old way puts a value where a location in the file should be.
