---
title: "An addon uses the old cache interface of ember-data"
stage: runtime
messages:
  - text: "StoreWrapper.notifyErrorsChange has been deprecated in favor of StoreWrapper.notifyChange"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "StoreWrapper.attributesDefinitionFor has been deprecated in favor of StoreWrapper.getSchemaDefinitionService().attributesDefinitionFor"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "StoreWrapper.relationshipsDefinitionFor has been deprecated in favor of StoreWrapper.getSchemaDefinitionService().relationshipsDefinitionFor"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "StoreWrapper.notifyPropertyChange has been deprecated in favor of StoreWrapper.notifyChange"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "StoreWrapper.notifyHasManyChange has been deprecated in favor of StoreWrapper.notifyChange"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "StoreWrapper.notifyBelongsToChange has been deprecated in favor of StoreWrapper.notifyChange"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "StoreWrapper.notifyStateChange has been deprecated in favor of StoreWrapper.notifyChange"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "StoreWrapper.isRecordInUSe has been deprecated in favor of StoreWrapper.hasRecord"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "StoreWrapper.disconnectRecord(<type>) has been deprecated in favor of StoreWrapper.disconnectRecord(<identifier>)"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "Store.createRecordDataFor(<type>, <id>, <lid>, <storeWrapper>) has been deprecated in favor of Store.createRecordDataFor(<identifier>, <storeWrapper>)"
    package: "ember-data"
    versions: ">=4.7.0 <4.12.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1cache-store-apis`."
  - text: "Store.createRecordDataFor(<type>, <id>, <lid>, <storeWrapper>) has been deprecated in favor of Store.createCache(<storeWrapper>)"
    package: "ember-data"
    versions: ">=4.12.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1-cache`."
  - text: "This RecordData uses the deprecated V1 RecordData Spec. Upgrade to V2 to maintain compatibility."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-v1-cache`."
  - text: "Expected store.instantiateRecord to have an arity of 2. recordDataFor and notificationManager args have been deprecated."
    package: "ember-data"
    versions: ">=4.12.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-instantiate-record-args`."
fixes:
  - kind: change-config
    steps: |
      Look for the addon that has its own `RecordData`, such as `ember-m3` or `ember-data-model-fragments`, and use its version for your ember-data.
  - kind: pin-dependency
    when: "No newer version of the addon exists"
    package: "ember-data"
    version: "~4.12.8"
    steps: |
      Stay on ember-data 4.12, which still has the old interface, until you have replaced the addon.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-data: "4.11.3"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.ember-data=4.11.3
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/services/store.js: |
        import Store from '@ember-data/store';

        export default class CustomStore extends Store {
          createRecordDataFor(identifier, wrapper) {
            wrapper.attributesDefinitionFor('user');

            return super.createRecordDataFor(...arguments);
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { inject as service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.createRecord('user');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-data-deprecate-v1cache-store-apis"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-v1cache-store-apis
  - title: "Deprecation guide: ember-data-deprecate-v1-cache"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-v1-cache
  - title: "Deprecation guide: ember-data-deprecate-instantiate-record-args"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-instantiate-record-args
---

`RecordData` became the `Cache` interface. ember-data 5 has only the new one.
