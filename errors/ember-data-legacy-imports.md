---
title: "An import from `ember-data` is deprecated"
stage: runtime
messages:
  - text: "Importing from `ember-data/-private` is deprecated without replacement."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/adapter` is deprecated. Please import from `@ember-data/adapter` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/adapters/errors` is deprecated. Please import from `@ember-data/adapter` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/adapters/json-api` is deprecated. Please import from `@ember-data/adapter/json-api` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/adapters/rest` is deprecated. Please import from `@ember-data/adapter/rest` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/attr` is deprecated. Please import from `@ember-data/model` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data` is deprecated. Please import from the appropriate `@ember-data/*` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/model` is deprecated. Please import from `@ember-data/model` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/relationships` is deprecated. Please import from `@ember-data/model` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/serializer` is deprecated. Please import from `@ember-data/serializer` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/serializers/embedded-records-mixin` is deprecated. Please import from `@ember-data/serializer/rest` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/serializers/json-api` is deprecated. Please import from `@ember-data/serializer/json-api` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/serializers/json` is deprecated. Please import from `@ember-data/serializer/json` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/serializers/rest` is deprecated. Please import from `@ember-data/serializer/rest` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/setup-container` is deprecated without replacement"
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "Importing from `ember-data/transform` is deprecated. Please import from `@ember-data/serializer/transform` instead."
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
fixes:
  - kind: change-code
    steps: |
      | Old | New |
      | --- | --- |
      | `ember-data/model` | `@ember-data/model` |
      | `ember-data/adapters/json-api` | `@ember-data/adapter/json-api` |
      | `ember-data/adapters/rest` | `@ember-data/adapter/rest` |
      | `ember-data/adapters/errors` | `@ember-data/adapter/error` |
      | `ember-data/serializers/json-api` | `@ember-data/serializer/json-api` |
      | `ember-data/transform` | `@ember-data/serializer/transform` |
      | `import DS from "ember-data"` | the packages above |

      The classes are the same, so a search and replace is enough.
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
        import Model from 'ember-data/model';

        export default class UserModel extends Model {}
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.createRecord('user');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-legacy-imports
---

`ember-data` only passes these on from other packages.
