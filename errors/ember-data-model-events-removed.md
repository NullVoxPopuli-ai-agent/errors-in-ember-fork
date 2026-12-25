---
title: "Models no longer have events or `toJSON`"
stage: runtime
messages:
  - text: 'Called the built-in `toJSON` on the record "${constructorModelName}:${id}". The built-in `toJSON` method on instances of classes extending `Model` is deprecated. For more information see the link below.'
    package: "ember-data"
    versions: ">=3.14.0 <4.2.0"
    note: "A deprecation warning, with the id `ember-data:model.toJSON`."
  - text: "You defined a `${methodName}` method for ${constructor} but lifecycle events for models have been deprecated."
    package: "ember-data"
    versions: ">=3.13.0 <4.3.0"
    note: "A deprecation warning, with the id `ember-data:record-lifecycle-event-methods`."
  - text: "Attempted to define ${methodName} on ${recordModelName}#${recordId}"
    package: "ember-data"
    versions: ">=3.12.0 <3.13.0"
    note: "A deprecation warning, with the id `ember-data:record-lifecycle-event-methods`."
fixes:
  - kind: change-code
    steps: |
      | Old | New |
      | --- | --- |
      | `didCreate`, `didUpdate` and the like | code after `await record.save()` |
      | `ready`, `didLoad` | a getter on the model |
      | `record.on("…")` | tracked state such as `record.isSaving` |
      | `record.toJSON()` | `record.serialize()` |
links:
  - title: "Deprecation guide: ember-data-model-toJSON"
    url: https://deprecations.emberjs.com/id/ember-data-model-toJSON
  - title: "Deprecation guide: ember-data-record-lifecycle-event-methods"
    url: https://deprecations.emberjs.com/id/ember-data-record-lifecycle-event-methods
---

Events hid what happens after a save. They were deprecated in ember-data 3.12 and removed in 4.0.
