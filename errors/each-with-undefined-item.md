---
title: "`{{#each}}` with a `key` gets a list with an empty item"
stage: runtime
messages:
  - text: "boundsList cannot be empty"
    package: "ember-source"
    versions: ">=5.6.0 <6.4.0"
    note: "Development builds only."
fixes:
  - kind: upgrade-addon
    package: "ember-source"
    version: "^7.0.0"
  - kind: change-code
    when: "You can't update yet"
    steps: |
      Remove the empty items before the template sees them:

      ```js
      get items() {
        return this.args.items.filter((item) => item != null);
      }
      ```
related:
  - each-key-invalid
links:
  - title: "emberjs/ember.js issue 20786"
    url: https://github.com/emberjs/ember.js/issues/20786
---

With `key="id"`, Ember reads `id` from every item. An item that is `null` or `undefined` has no `id`, and the crash leaves the list half rendered, which gives this message.
