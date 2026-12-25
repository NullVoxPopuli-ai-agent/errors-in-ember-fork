---
title: "A record was changed or saved after it was deleted or unloaded"
stage: runtime
messages:
  - text: "Cannot initiate a save request for an unloaded record: ${identifierLid}"
    package: "ember-data"
    versions: ">=4.5.0"
  - text: "Attempted to set '${key}' to '${value}' on the deleted record ${object}"
    package: "ember-data"
    versions: ">=3.2.0 <4.5.0"
  - text: "Attempted to set '${key}' on the deleted record ${object}"
    package: "ember-data"
    versions: ">=3.23.0 <5.3.13"
  - text: "Attempted to set '${key}' on the deleted record ${identifierType}:${identifierId} (${identifierLid})"
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Attempted to update the ${type} record, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "Attempted to fetch the hasMany relationship for ${type}, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "Attempted to fetch the belongsTo relationship for ${type}, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "Attempted to delete the ${type} record, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "Attempted to strip the url from the ${type} record for coalescing, but the record has no id"
    package: "ember-data"
    versions: ">=4.0.0"
  - text: "A record in a disconnected state cannot utilize the store. This typically means the record has been destroyed, most commonly by unloading it."
    package: "ember-data"
    versions: ">=4.5.0"
    note: "This is what ember-data 5.3 shows when code saves a record after `unloadRecord()`."
fixes:
  - kind: change-code
    steps: |
      Do not change a record after `destroyRecord()`. Call `rollbackAttributes()` to bring back a record that is deleted but not saved. A new record has no id, so `reload()` and links to it work only after `save()`.
reproductions:
  - title: "Attempted to set '${key}' on the deleted record ${object}"
    packages:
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
      app/adapters/application.js: |
        import JSONAPIAdapter from '@ember-data/adapter/json-api';

        export default class ApplicationAdapter extends JSONAPIAdapter {
          async deleteRecord() {
            return null;
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            const user = this.store.push({ data: { id: '1', type: 'user', attributes: { name: 'Ada' } } });

            user.deleteRecord();
            user.name = 'Grace';

            return user;
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "A record in a disconnected state cannot utilize the store. This typically means the…"
    packages:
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
            const user = this.store.push({ data: { id: '1', type: 'user', attributes: { name: 'Ada' } } });

            user.unloadRecord();

            return this.store.saveRecord(user);
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

The store no longer tracks this record, or the server does not know it yet.
