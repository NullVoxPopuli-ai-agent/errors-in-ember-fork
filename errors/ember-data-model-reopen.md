---
title: "`Model.reopen` is no longer supported"
stage: runtime
messages:
  - text: "Model.reopen is deprecated. Use Foo extends Model to extend your class instead."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-model-reopen`."
  - text: "Model.reopen is deprecated. Use Foo extends Model to extend your class instead."
    package: "ember-data"
    versions: ">=5.0.0 <5.3.13"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Model.reopenClass is deprecated. Use Foo extends Model to add static methods and properties to your class instead."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-model-reopenclass`."
  - text: "Model.reopenClass is deprecated. Use Foo extends Model to add static methods and properties to your class instead."
    package: "ember-data"
    versions: ">=5.0.0 <5.3.13"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Extend the class, and put static members in it.

      ```js
      export default class User extends BaseUser {
        static displayName = "User";
      }
      ```
  - kind: change-config
    when: "An addon calls it"
    steps: |
      Upgrade the addon to its newest version.
links:
  - title: "Deprecation guide: ember-data-deprecate-model-reopen"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-model-reopen
  - title: "Deprecation guide: ember-data-deprecate-model-reopenclass"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-model-reopenclass
---

`reopen` changed a class after other code had already used it.
