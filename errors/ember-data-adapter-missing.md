---
title: "ember-data has no adapter or serializer for a model"
stage: runtime
messages:
  - text: "No adapter was found for '${modelName}' and no 'application', store.adapter = 'adapter-fallback-name', or '-json-api' adapter were found as fallbacks."
    package: "ember-data"
    versions: ">=3.6.0 <3.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "No adapter was found for '${modelName}' and no 'application' adapter was found as a fallback."
    package: "ember-data"
    versions: ">=3.14.0"
  - text: "No serializer was found for '${modelName}' and no 'application', Adapter.defaultSerializer, or '-default' serializer were found as fallbacks."
    package: "ember-data"
    versions: ">=3.8.0 <3.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "No serializer was found for '${modelName}' and no 'application' serializer was found as a fallback"
    package: "ember-data"
    versions: ">=3.14.0 <4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to find a record but you have no adapter (for ${typeClass})"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "You tried to reload a record but you have no adapter (for ${modelName})"
    package: "ember-data"
    versions: ">=2.3.0 <4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to load a hasMany relationship but you have no adapter (for ${ownerType})"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "You tried to load a belongsTo relationship but you have no adapter (for ${ownerType})"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "You tried to load a query but you have no adapter (for ${typeClass})"
    package: "ember-data"
    versions: ">=2.3.0 <4.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to make a query but you have no adapter (for ${typeClass})"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "You tried to load all records but you have no adapter (for ${typeClass})"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "You tried to update a record but you have no adapter (for ${modelClassModelName})"
    package: "ember-data"
    versions: ">=2.11.0"
  - text: "Cannot serialize record, no serializer defined"
    package: "ember-data"
    versions: ">=4.5.0"
  - text: "Cannot serialize record, no serializer found"
    package: "ember-data"
    versions: ">=4.5.0"
  - text: "Your application is utilizing a deprecated hidden fallback adapter (-json-api). Please implement an application adapter to function as your fallback."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-secret-adapter-fallback`."
  - text: |-
      store.adapterFor(modelName) resolved the ("-json-api") adapter via the deprecated `store.defaultAdapter` property.

      	Previously, applications could define the store's `adapter` property which would be used by `defaultAdapter` and `adapterFor` as a fallback for when an adapter was not found by an exact name match. This behavior is deprecated in favor of explicitly defining an application or type-specific adapter.
    package: "ember-data"
    versions: ">=3.14.0 <4.3.0"
    note: "A deprecation warning, with the id `ember-data:default-adapter`."
  - text: |-
      store.serializerFor("${modelName}") resolved the "${serializerName}" serializer via the deprecated `adapter.defaultSerializer` property.

      	Previously, if no application or type-specific serializer was specified, the store would attempt to lookup a serializer via the `defaultSerializer` property on the type's adapter. This behavior is deprecated in favor of explicitly defining a type-specific serializer or application serializer
    package: "ember-data"
    versions: ">=3.14.0 <4.3.0"
    note: "A deprecation warning, with the id `ember-data:default-serializer`."
  - text: |-
      store.serializerFor("${modelName}") resolved the "-default" serializer via the deprecated "-default" lookup fallback.

      	Previously, when no type-specific serializer, application serializer, or adapter.defaultSerializer had been defined by the app, the "-default" serializer would be used which defaulted to the `JSONSerializer`. This behavior is deprecated in favor of explicitly defining an application or type-specific serializer
    package: "ember-data"
    versions: ">=3.14.0 <4.3.0"
    note: "A deprecation warning, with the id `ember-data:default-serializer`."
fixes:
  - kind: change-code
    steps: |
      Create both for the whole app.

      ```js
      // app/adapters/application.js
      export { default } from "@ember-data/adapter/json-api";

      // app/serializers/application.js
      export { default } from "@ember-data/serializer/json-api";
      ```

      Use `rest` instead of `json-api` if that is what your server speaks.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-data: "5.3.13"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-data=5.3.13
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.findRecord('user', '1');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-data-deprecate-secret-adapter-fallback"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-secret-adapter-fallback
  - title: "Deprecation guide: ember-data-default-adapter"
    url: https://deprecations.emberjs.com/id/ember-data-default-adapter
---

ember-data used to fall back to JSON:API without telling you. Since version 5 it needs an `application` adapter.
