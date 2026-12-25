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
        import User from 'my-app/models/user';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            User.reopen({ kind: 'admin' });

            return this.store.createRecord('user');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-data-deprecate-model-reopen"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-model-reopen
  - title: "Deprecation guide: ember-data-deprecate-model-reopenclass"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-model-reopenclass
---

`reopen` changed a class after other code had already used it.
