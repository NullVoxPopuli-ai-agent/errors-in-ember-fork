---
title: "`DS` or other parts of old ember-data are deprecated"
stage: runtime
messages:
  - text: "Using the global version of DS is deprecated. Please either import the specific modules needed or `import DS from 'ember-data';`."
    package: "ember-data"
    versions: ">=2.7.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-data.global-ds`."
  - text: "RESTAdapter#ajax has been deprecated please use. `methodForRequest`, `urlForRequest`, `headersForRequest` or `dataForRequest` instead."
    package: "ember-data"
    versions: ">=2.7.0 <3.2.0"
    note: "A deprecation warning, with the id `ds.rest-adapter.ajax`."
  - text: "RESTAdapter#ajaxOptions has been deprecated please use. `methodForRequest`, `urlForRequest`, `headersForRequest` or `dataForRequest` instead."
    package: "ember-data"
    versions: ">=2.7.0 <3.2.0"
    note: "A deprecation warning, with the id `ds.rest-adapter.ajax-options`."
  - text: "JSONAPIAdapter#ajax has been deprecated please use. `methodForRequest`, `urlForRequest`, `headersForRequest` or `dataForRequest` instead."
    package: "ember-data"
    versions: ">=2.7.0 <3.2.0"
    note: "A deprecation warning, with the id `ds.json-api-adapter.ajax`."
  - text: "Use of lookupAdapter is deprecated, use adapterFor instead."
    package: "ember-data"
    versions: ">=2.11.0 <3.4.0"
    note: "A deprecation warning, with the id `ds.store.lookupAdapter`."
  - text: "You can no longer pass a modelClass as the first argument to store.buildInternalModel. Pass modelName instead."
    package: "ember-data"
    versions: ">=2.12.0 <2.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You can no longer pass a modelClass as the first argument to store._buildInternalModel. Pass modelName instead."
    package: "ember-data"
    versions: ">=2.14.0 <3.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Passing classes to store methods has been removed. Please pass a dasherized string instead of ${modelName}"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Passing classes to store.adapterFor has been removed. Please pass a dasherized string instead of ${modelName}"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Passing classes to store.serializerFor has been removed. Please pass a dasherized string instead of ${modelName}"
    package: "ember-data"
    versions: ">=2.3.0"
  - text: "Passing classes to store methods has been removed. Please pass a dasherized string instead of ${modelName}"
    package: "ember-data"
    versions: ">=2.8.0 <2.8.1"
    note: "A deprecation warning, with the id `ds.store.passing-classes-deprecated`."
fixes:
  - kind: change-code
    steps: |
      Import what you need, and name models by string.

      ```diff
      -DS.Model.extend({ name: DS.attr("string") });
      +import Model, { attr } from "@ember-data/model";
      +export default class User extends Model {
      +  @attr("string") name;
      +}
      ```

      Instead of overriding `ajax`, override `urlForRequest`-style hooks such as `urlForFindRecord`, or the `headers` getter.
reproductions:
  - packages:
      ember-source: "2.18.2"
      ember-data: "3.0.4"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2 devDependencies.ember-data=3.0.4
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import DS from 'ember-data';

        export default DS.Model.extend({});
      app/routes/application.js: |
        import Route from '@ember/routing/route';

        export default Route.extend({
          model() {
            return this.store.lookupAdapter('user').toString();
          }
        });
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

These are from ember-data 2 and 3. All of them are gone in version 4 or earlier.
