---
title: "`function() {}.property()` and `.observes()` were removed"
stage: runtime
messages:
  - text: "Function prototype extensions have been deprecated, please migrate from function(){}.property('bar') to computed('bar', function() {})."
    package: "ember-source"
    versions: ">=3.11.0 <4.0.0"
    note: "A deprecation warning, with the id `function-prototype-extensions.property`."
  - text: "Function prototype extensions have been deprecated, please migrate from function(){}.observes('foo') to observer('foo', function() {})."
    package: "ember-source"
    versions: ">=3.11.0 <4.0.0"
    note: "A deprecation warning, with the id `function-prototype-extensions.observes`."
  - text: "Function prototype extensions have been deprecated, please migrate from function(){}.on('foo') to on('foo', function() {})."
    package: "ember-source"
    versions: ">=3.11.0 <4.0.0"
    note: "A deprecation warning, with the id `function-prototype-extensions.on`."
  - text: "(intermediate value).property is not a function"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "The text of the browser on ember-source 4 or newer."
fixes:
  - kind: change-code
    steps: |
      Use a getter with tracked state.

      ```diff
      -fullName: function () {
      -  return `${this.get("first")} ${this.get("last")}`;
      -}.property("first", "last"),
      +get fullName() {
      +  return `${this.first} ${this.last}`;
      +}
      ```
  - kind: change-code
    when: "An addon does this"
    steps: |
      The addon was last changed before 2015. Replace it.
links:
  - title: "Deprecation guide: function-prototype-extensions-property"
    url: https://deprecations.emberjs.com/id/function-prototype-extensions-property
  - title: "Deprecation guide: function-prototype-extensions-observes"
    url: https://deprecations.emberjs.com/id/function-prototype-extensions-observes
  - title: "Deprecation guide: function-prototype-extensions-on"
    url: https://deprecations.emberjs.com/id/function-prototype-extensions-on
---

Ember used to add `property`, `observes` and `on` to every function. ember-source 3.11 deprecated that, and 4.0 removed it.
