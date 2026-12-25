---
title: "The `key` of `{{#each}}` is not valid"
stage: runtime
messages:
  - text: "invalid keypath: '${keyForPath}'"
    package: "ember-source"
    versions: ">=3.17.0 <3.17.3"
  - text: "invalid keypath: '${path}', valid keys: @index, @identity, or a path"
    package: "ember-source"
    versions: ">=3.17.3"
fixes:
  - kind: change-code
    steps: |
      Use the name of a property, `@index` or `@identity`.

      ```hbs
      {{#each @rows key="id" as |row|}}
      ```
---

`key` tells Ember which item is which when the list changes.
