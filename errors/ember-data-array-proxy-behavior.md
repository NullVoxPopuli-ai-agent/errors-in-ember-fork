---
title: "ember-data arrays no longer act like classic Ember arrays"
stage: runtime
messages:
  - text: "The `${fnName}` method on the class ${className} is deprecated. Use the native array method `${replName}` instead."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-array-like`."
  - text: "The EmberObject ${method} method on the class ${NAME} is deprecated. Use dot-notation javascript get/set access instead."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-array-like`."
  - text: "Do not call A() on EmberData RecordArrays"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:no-a-with-array-like`."
  - text: "Do not call A() on EmberData RecordArrays"
    package: "ember-data"
    versions: ">=4.7.0 <5.3.13"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Do not use A() on an EmberData PromiseManyArray"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:no-a-with-array-like`."
  - text: "Do not use A() on an EmberData PromiseManyArray"
    package: "ember-data"
    versions: ">=4.7.0 <5.3.13"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The createRecord method on ember-data's PromiseManyArray is deprecated. await the promise and work with the ManyArray directly."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-promise-many-array-behaviors`."
  - text: "The firstObject property on ember-data's PromiseManyArray is deprecated. await the promise and work with the ManyArray directly."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-promise-many-array-behaviors`."
  - text: "The lastObject property on ember-data's PromiseManyArray is deprecated. await the promise and work with the ManyArray directly."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-promise-many-array-behaviors`."
  - text: "The ${method} method on ember-data's PromiseManyArray is deprecated. await the promise and work with the ManyArray directly."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-promise-many-array-behaviors`."
  - text: "Accessing ${prop} on this PromiseArray is deprecated. The return type is being changed from PromiseArray to a Promise. The only available methods to access on this promise are .then, .catch and .finally"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-promise-proxies`."
  - text: "Accessing ${prop} on this PromiseObject is deprecated. The return type is being changed from PromiseObject to a Promise. The only available methods to access on this promise are .then, .catch and .finally"
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-promise-proxies`."
  - text: "You passed in a PromiseProxy to a Relationship API that now expects a resolved value. await the value before setting it."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-promise-proxies`."
  - text: "You passed in a Promise to a Reference API that now expects a resolved value. await the value before setting it."
    package: "ember-data"
    versions: ">=4.7.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-promise-proxies`."
fixes:
  - kind: change-code
    steps: |
      Use the methods of native arrays, and await relationships.

      ```diff
      -post.comments.toArray().filterBy("isNew");
      +(await post.comments).filter((comment) => comment.isNew);
      ```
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
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { inject as service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.peekAll('user').toArray();
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-data-deprecate-array-like"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-array-like
  - title: "Deprecation guide: ember-data-no-a-with-array-like"
    url: https://deprecations.emberjs.com/id/ember-data-no-a-with-array-like
  - title: "Deprecation guide: ember-data-deprecate-promise-many-array-behaviors"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-promise-many-array-behaviors
  - title: "Deprecation guide: ember-data-deprecate-promise-proxies"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-promise-proxies
---

ember-data 5 returns native arrays. `toArray`, `objectAt`, `firstObject`, `filterBy` and the like are gone.
