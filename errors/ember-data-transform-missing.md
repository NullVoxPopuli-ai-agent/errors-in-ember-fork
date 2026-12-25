---
title: "ember-data can't find a transform"
stage: runtime
messages:
  - text: "Unable to find the transform for `attr('${attributeType}')`"
    package: "ember-data"
    versions: ">=3.5.0"
  - text: "Unable to find transform for '${attributeType}'"
    package: "ember-data"
    versions: ">=2.3.0 <3.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'You are relying on the automatic registration of the transforms "date", "number", "boolean", and "string". Likely this means you are using a legacy ember-qunit moduleFor helper. Add "needs: [''transform:date'', ''transform:boolean'', ''transform:number'', ''transform:string'']", "integration: true", or refactor to modern syntax to resolve this deprecation.'
    package: "ember-data"
    versions: ">=3.14.0 <4.3.0"
    note: "A deprecation warning, with the id `ember-data:-legacy-test-registrations`."
  - text: "You are relying on ember-data auto-magically installing the BooleanTransform. Use `export { BooleanTransform as default } from 'ember-data/serializer/transform';` in app/transforms/boolean.js instead"
    package: "ember-data"
    versions: ">=5.3.0 <5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "You are relying on ember-data auto-magically installing the BooleanTransform. Use `export { BooleanTransform as default } from '@ember-data/serializer/transform';` in app/transforms/boolean.js instead"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "You are relying on ember-data auto-magically installing the DateTransform. Use `export { DateTransform as default } from 'ember-data/serializer/transform';` in app/transforms/date.js instead"
    package: "ember-data"
    versions: ">=5.3.0 <5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "You are relying on ember-data auto-magically installing the DateTransform. Use `export { DateTransform as default } from '@ember-data/serializer/transform';` in app/transforms/date.js instead"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "You are relying on ember-data auto-magically installing the NumberTransform. Use `export { NumberTransform as default } from 'ember-data/serializer/transform';` in app/transforms/number.js instead"
    package: "ember-data"
    versions: ">=5.3.0 <5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "You are relying on ember-data auto-magically installing the NumberTransform. Use `export { NumberTransform as default } from '@ember-data/serializer/transform';` in app/transforms/number.js instead"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "You are relying on ember-data auto-magically installing the StringTransform. Use `export { StringTransform as default } from 'ember-data/serializer/transform';` in app/transforms/string.js instead"
    package: "ember-data"
    versions: ">=5.3.0 <5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "You are relying on ember-data auto-magically installing the StringTransform. Use `export { StringTransform as default } from '@ember-data/serializer/transform';` in app/transforms/string.js instead"
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
  - text: "No transformation registered with name '${fieldType}' for '${kind}' field '${fieldName}'"
    package: "ember-data"
    versions: ">=5.6.0"
  - text: "No transformation registered with name '${fieldType}' for '${kind}' field '<unknown name>'"
    package: "ember-data"
    versions: ">=5.6.0"
  - text: "No transformation registered with name '${fieldType}' for '<unknown kind>' field '${fieldName}'"
    package: "ember-data"
    versions: ">=5.6.0"
  - text: "No transformation registered with name '${fieldType}' for '<unknown kind>' field '<unknown name>'"
    package: "ember-data"
    versions: ">=5.6.0"
  - text: "No '${fieldType}' transform defined for use by ${identifierType}.${prop}"
    package: "ember-data"
    versions: ">=5.6.0"
fixes:
  - kind: change-code
    when: "The transform is `boolean`, `date`, `number` or `string`"
    steps: |
      Export it from your app. For example, `app/transforms/date.js`:

      ```js
      export { DateTransform as default } from "@ember-data/serializer/transform";
      ```

      The others are `BooleanTransform`, `NumberTransform` and `StringTransform`.
  - kind: change-code
    when: "The transform is your own"
    steps: |
      Check that `@attr("money")` and `app/transforms/money.js` have the same name, and that the file has a default export.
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
          @attr('money') balance;
        }
      app/serializers/application.js: |
        import JSONAPISerializer from '@ember-data/serializer/json-api';

        export default class ApplicationSerializer extends JSONAPISerializer {

        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.createRecord('user', { balance: 1 }).serialize();
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-data-deprecate-legacy-imports"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-legacy-imports
---

`@attr("date")` looks up `transform:date`. The `ember-data` package used to put four of them into the app, and is stopping that.
