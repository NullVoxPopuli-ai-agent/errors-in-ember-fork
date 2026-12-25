---
title: "A relationship has no `async`, `inverse` or type"
stage: runtime
messages:
  - text: "belongsTo(<type>, <options>) must specify options.async as either `true` or `false`."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-relationships`."
  - text: "hasMany(<type>, <options>) must specify options.async as either `true` or `false`."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-relationships`."
  - text: "belongsTo(<type>, <options>) must specify options.inverse as either `null` or string type of the related resource."
    package: "ember-data"
    versions: ">=4.7.0 <4.12.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-relationships`."
  - text: "hasMany(<type>, <options>) must specify options.inverse as either `null` or string type of the related resource."
    package: "ember-data"
    versions: ">=4.7.0 <4.12.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-relationships`."
  - text: "belongsTo(<type>, <options>) must specify options.inverse as either `null` or the name of the field on the related resource type."
    package: "ember-data"
    versions: ">=4.12.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-relationships`."
  - text: "hasMany(<type>, <options>) must specify options.inverse as either `null` or the name of the field on the related resource type."
    package: "ember-data"
    versions: ">=4.12.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-relationships`."
  - text: "belongsTo() must specify the string type of the related resource as the first parameter"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-relationships`."
  - text: "hasMany(<type>, <options>) must specify the string type of the related resource as the first parameter"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-strict-relationships`."
  - text: "Expected belongsTo options.async to be a boolean"
    package: "ember-data"
    versions: ">=4.7.0 <5.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected belongsTo options.inverse to be either null or the string type of the related resource."
    package: "ember-data"
    versions: ">=4.7.0 <5.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected hasMany options.async to be a boolean"
    package: "ember-data"
    versions: ">=4.7.0"
  - text: "Expected relationship definition to specify async"
    package: "ember-data"
    versions: ">=4.7.0"
fixes:
  - kind: change-code
    steps: |
      Write out the type, `async` and `inverse` for both sides.

      ```js
      // app/models/post.js
      @hasMany("comment", { async: false, inverse: "post" }) comments;

      // app/models/comment.js
      @belongsTo("post", { async: false, inverse: "comments" }) post;
      ```

      `inverse` is the name of the field on the other model, or `null` if there is none. `async: true` was the default before.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-non-strict-relationships
---

ember-data 4 guessed these values and warned about it. ember-data 5 does not guess, because a wrong inverse changed data in ways that were hard to see.
