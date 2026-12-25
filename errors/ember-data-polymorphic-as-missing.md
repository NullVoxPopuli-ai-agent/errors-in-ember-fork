---
title: "A polymorphic relationship is missing `as`"
stage: runtime
messages:
  - text: "Relationships that satisfy polymorphic relationships MUST define which abstract-type they are satisfying using 'as'. The field '${fieldOnInverse}' on type '${inverseSchemaModelName}' is misconfigured."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:non-explicit-relationships`."
  - text: "Relationships that satisfy polymorphic relationships MUST define which abstract-type they are satisfying using 'as'. The field '${fieldOnInverse}' on type '${inverseSchemaModelName}' is misconfigured."
    package: "ember-data"
    versions: ">=4.7.0 <5.3.13"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Provided object does not correctly implement Symbol.observable"
    package: "ember-data"
    versions: ">=3.9.0 <3.11.0"
  - text: "The schema for the relationship '${inverseKey}' on '${addedIdentifierType}' type does not correctly implement '${parentDefinitionType}' and thus cannot be assigned to the '${key}' relationship in '${parentIdentifierType}'. If using this record in this polymorphic relationship is desired, correct the errors in the schema shown below:${errors}"
    package: "ember-data"
    versions: ">=4.12.8"
  - text: "The '${addedModelName}' type does not implement '${relationshipModelName}' and thus cannot be assigned to the '${key}' relationship in '${parentModelName}'. Make it a descendant of '${relationshipModelName}' or use a mixin of the same name."
    package: "ember-data"
    versions: ">=3.4.0 <5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'The schema for the relationship ''${inverseKey}'' on ''${addedIdentifierType}'' type does not implement ''${parentDefinitionType}'' and thus cannot be assigned to the ''${key}'' relationship in ''${parentIdentifierType}''. The definition should specify ''as: "${parentDefinitionType}"'' in options.'
    package: "ember-data"
    versions: ">=4.7.0"
  - text: "The '${addedIdentifierType}' type does not implement '${parentDefinitionType}' and thus cannot be assigned to the '${key}' relationship in '${parentIdentifierType}'. If this relationship should be polymorphic, mark ${inverseType}.${key} as `polymorphic: true` and ${addedIdentifierType}.${inverseKey} as implementing it via `as: '${parentDefinitionType}'`."
    package: "ember-data"
    versions: ">=4.12.8"
  - text: "The '<${addedIdentifierType}>.${inverseKey}' relationship cannot be used polymorphically because '<${inverseType}>.${key} is not a polymorphic relationship. To use this relationship in a polymorphic manner, fix the following schema issues on the relationships schema for '${inverseType}':${errors}"
    package: "ember-data"
    versions: ">=4.12.8"
  - text: "No '${inverseKey}' field exists on '${addedIdentifierType}'. To use this type in the polymorphic relationship '${inverseType}.${key}' the relationships schema definition for ${addedIdentifierType} should include:${parentDefinition}"
    package: "ember-data"
    versions: ">=4.12.8"
  - text: "You should not specify both options.as and options.inverse as null on ${modelName}.${metaName}, as if there is no inverse field there is no abstract type to conform to. You may have intended for this relationship to be polymorphic, or you may have mistakenly set inverse to null."
    package: "ember-data"
    versions: ">=4.12.8"
fixes:
  - kind: change-code
    steps: |
      Mark the relationship as polymorphic on one side, and say with `as` which type the other side stands for.

      ```js
      // app/models/comment.js
      @belongsTo("commentable", { async: false, inverse: "comments", polymorphic: true }) subject;

      // app/models/post.js and app/models/photo.js
      @hasMany("comment", { async: false, inverse: "subject", as: "commentable" }) comments;
      ```
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-non-explicit-relationships
---

Older versions checked with a shared parent class or a mixin. Newer ones compare the definitions, so both have to agree.
