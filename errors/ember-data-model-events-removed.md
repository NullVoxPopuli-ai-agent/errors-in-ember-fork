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
reproductions:
  - packages:
      ember-source: "3.28.12"
      ember-data: "3.28.13"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12 devDependencies.ember-data=3.28.13
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;

          didLoad() {}
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { inject as service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.push({ data: { id: '1', type: 'user', attributes: { name: 'Ada' } } });
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-data-model-toJSON"
    url: https://deprecations.emberjs.com/id/ember-data-model-toJSON
  - title: "Deprecation guide: ember-data-record-lifecycle-event-methods"
    url: https://deprecations.emberjs.com/id/ember-data-record-lifecycle-event-methods
---

Events hid what happens after a save. They were deprecated in ember-data 3.12 and removed in 4.0.
