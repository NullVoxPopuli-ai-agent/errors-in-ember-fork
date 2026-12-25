---
title: "The response to a save has no `id`"
stage: runtime
messages:
  - text: "The 'id' for a RecordIdentifier should not be updated once it has been set. Attempted to set id for '${lid}' to '${id}'."
    package: "ember-data"
    versions: ">=3.13.0 <5.6.0"
    note: "A warning. The new id is `null`."
fixes:
  - kind: change-code
    steps: |
      Return the whole record from the server, with its `id`.
  - kind: change-code
    steps: |
      If you can't change the server, answer with status 204 and no body. ember-data then keeps the values that it has.
related:
  - ember-data-id-changed-on-save
  - ember-data-empty-response
links:
  - title: "Forum: Ember Store Issue"
    url: https://discuss.emberjs.com/t/19734
---

After a save, ember-data copies the response into the record. Without an `id` in it, ember-data reads the id as `null`.
