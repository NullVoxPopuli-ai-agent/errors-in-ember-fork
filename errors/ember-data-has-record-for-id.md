---
title: "`store.hasRecordForId` is deprecated"
stage: runtime
messages:
  - text: "store.hasRecordForId has been deprecated in favor of store.peekRecord"
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-has-record-for-id`."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -if (this.store.hasRecordForId("post", id)) {
      +if (this.store.peekRecord("post", id)) {
      ```
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-has-record-for-id
---

Both answer the same question without a request.
