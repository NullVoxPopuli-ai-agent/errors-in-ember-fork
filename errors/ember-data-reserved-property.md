---
title: "A model uses a reserved name for a field"
stage: runtime
messages:
  - text: "'${key}' is a reserved property name on instances of classes extending Model. Please choose a different property name for your attr on ${constructor}"
    package: "ember-data"
    versions: ">=3.6.0"
  - text: "'_internalModel' is a reserved property name on instances of classes extending Model. Please choose a different property name for ${constructor}"
    package: "ember-data"
    versions: ">=3.6.0 <4.7.0"
  - text: "'recordData' is a reserved property name on instances of classes extending Model. Please choose a different property name for ${constructor}"
    package: "ember-data"
    versions: ">=3.6.0 <3.9.0"
  - text: "'currentState' is a reserved property name on instances of classes extending Model. Please choose a different property name for ${constructor}"
    package: "ember-data"
    versions: ">=3.6.0"
  - text: "'${key}' is a reserved property name on instances of classes extending Model. Please choose a different property name for your belongsTo on ${constructor}"
    package: "ember-data"
    versions: ">=3.6.0"
  - text: "'${key}' is a reserved property name on instances of classes extending Model. Please choose a different property name for your hasMany on ${constructor}"
    package: "ember-data"
    versions: ">=3.6.0"
  - text: "'content' is a reserved property name on instances of classes extending Model. Please choose a different property name for ${constructor}"
    package: "ember-data"
    versions: ">=3.28.0 <3.28.13"
  - text: "Unable to determine if 'currentState' is a reserved property name on instances of classes extending Model. Please ensure that 'currentState' is not defined as a property on ${constructor}"
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Unable to determine if 'id' is a reserved property name on instances of classes extending Model. Please ensure that 'id' is not defined as a property on ${constructor}"
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "You may not set `id` as an attribute on your model. Please remove any lines that look like: `id: DS.attr('<type>')` from ${constructor}"
    package: "ember-data"
    versions: ">=2.3.0 <3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You may not set `id` as an attribute on your model. Please remove any lines that look like: `id: attr('<type>')` from ${object}"
    package: "ember-data"
    versions: ">=3.11.0 <5.3.13"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Use another name in the model, and map it in the serializer.

      ```js
      // app/models/task.js
      @attr("string") currentStateName;

      // app/serializers/task.js
      attrs = { currentStateName: "currentState" };
      ```

      Do not define `id`. Each model has it.
---

Names such as `currentState`, `isSaving`, `errors` and `data` belong to `Model` itself.
