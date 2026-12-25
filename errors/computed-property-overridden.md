---
title: "Code set a computed property that has no setter"
stage: runtime
messages:
  - text: "The ${object}#${keyName} computed property was just overriden. This removes the computed property and replaces it with a plain value, and has been deprecated. If you want this behavior, consider defining a setter which does it manually."
    package: "ember-source"
    versions: ">=3.9.0 <3.17.0"
    note: "A deprecation warning, with the id `computed-property.override`."
  - text: "The ${object}#${keyName} computed property was just overridden. This removes the computed property and replaces it with a plain value, and has been deprecated. If you want this behavior, consider defining a setter which does it manually."
    package: "ember-source"
    versions: ">=3.17.0 <4.0.0"
    note: "A deprecation warning, with the id `computed-property.override`."
  - text: "Cannot override the computed property `${keyName}` on ${object}."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot set read-only property '${keyName}' on object: ${object}"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: 'Cannot set read-only property "${keyName}" on object: ${object}'
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Give the computed property a setter, or store the value that callers can change in its own field.

      ```js
      @tracked _title;

      get title() {
        return this._title ?? this.args.title;
      }

      set title(value) {
        this._title = value;
      }
      ```
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/computed-property-override
---

Setting a computed property without a setter used to replace it with a plain value, and it stopped updating. ember-source 3.9 deprecated that, and 4.0 throws. A property made with `readOnly()` always threw.
