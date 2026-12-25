---
title: "An adapter does not implement a method"
stage: runtime
messages:
  - text: "You subclassed the Adapter class but missing a findRecord override"
    package: "ember-data"
    versions: ">=3.26.0"
  - text: "You subclassed the Adapter class but missing a findAll override"
    package: "ember-data"
    versions: ">=3.26.0"
  - text: "You subclassed the Adapter class but missing a query override"
    package: "ember-data"
    versions: ">=3.26.0"
  - text: "You subclassed the Adapter class but missing a queryRecord override"
    package: "ember-data"
    versions: ">=3.26.0"
  - text: "You subclassed the Adapter class but missing a createRecord override"
    package: "ember-data"
    versions: ">=3.26.0"
  - text: "You subclassed the Adapter class but missing a updateRecord override"
    package: "ember-data"
    versions: ">=3.26.0"
  - text: "You subclassed the Adapter class but missing a deleteRecord override"
    package: "ember-data"
    versions: ">=3.26.0"
  - text: "You tried to reload a record but your adapter does not implement `findRecord`"
    package: "ember-data"
    versions: ">=2.3.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to load a hasMany relationship from a specified `link` in the original payload but your adapter does not implement `findHasMany`"
    package: "ember-data"
    versions: ">=2.3.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to load a belongsTo relationship from a specified `link` in the original payload but your adapter does not implement `findBelongsTo`"
    package: "ember-data"
    versions: ">=2.3.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to load a query but your adapter does not implement `query`"
    package: "ember-data"
    versions: ">=2.3.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to make a query but your adapter does not implement `queryRecord`"
    package: "ember-data"
    versions: ">=2.3.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to load all records but your adapter does not implement `findAll`"
    package: "ember-data"
    versions: ">=2.3.0 <2.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to reload a record but your adapter does not implement 'findRecord'"
    package: "ember-data"
    versions: ">=2.13.0 <4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to load a hasMany relationship from a specified 'link' in the original payload but your adapter does not implement 'findHasMany'"
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "You tried to load a belongsTo relationship from a specified 'link' in the original payload but your adapter does not implement 'findBelongsTo'"
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "You tried to load a query but your adapter does not implement 'query'"
    package: "ember-data"
    versions: ">=2.13.0 <4.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to make a query but your adapter does not implement 'queryRecord'"
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "You tried to load all records but your adapter does not implement 'findAll'"
    package: "ember-data"
    versions: ">=2.13.0"
  - text: "You tried to make a query but your adapter does not implement 'query'"
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "You tried to find a record but your adapter (for ${typeClass}) does not implement 'findRecord'"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "You tried to update a record but your adapter (for ${modelClassModelName}) does not implement '${operation}'"
    package: "ember-data"
    versions: ">=2.11.0"
  - text: "Expected the adapter to implement 'findHasMany' but it does not"
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Your adapter's '${operation}' method must return a value, but it returned 'undefined'"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Your adapter's serialize method must return an object, but it returned ${serialized}"
    package: "ember-data"
    versions: ">=5.3.13"
fixes:
  - kind: change-code
    steps: |
      Extend an adapter that has all the methods, or write the one that the message names. It has to return a promise.

      ```diff
      -import Adapter from "@ember-data/adapter";
      +import JSONAPIAdapter from "@ember-data/adapter/json-api";
      ```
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
      app/adapters/application.js: |
        import Adapter from '@ember-data/adapter';

        export default class ApplicationAdapter extends Adapter {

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
---

The base `Adapter` class is empty on purpose.
