---
title: "A model has a relationship to itself without `inverse`"
stage: runtime
messages:
  - text: "Detected a reflexive relationship by the name of '${name}' without an inverse option. Look at http://emberjs.com/guides/models/defining-models/#toc_reflexive-relation for how to explicitly specify inverses."
    package: "ember-data"
    versions: ">=2.3.0 <2.16.0"
    note: "A warning."
  - text: "Detected a reflexive relationship by the name of '${name}' without an inverse option. Look at https://emberjs.com/guides/models/defining-models/#toc_reflexive-relation for how to explicitly specify inverses."
    package: "ember-data"
    versions: ">=2.16.0 <2.17.0"
    note: "A warning."
  - text: "Detected a reflexive relationship by the name of '${name}' without an inverse option. Look at https://guides.emberjs.com/current/models/relationships/#toc_reflexive-relations for how to explicitly specify inverses."
    package: "ember-data"
    versions: ">=2.17.0 <4.7.0"
    note: "A warning."
  - text: "Detected a reflexive relationship named '${name}' on the schema for '${relationshipType}' without an inverse option. Look at https://guides.emberjs.com/current/models/relationships/#toc_reflexive-relations for how to explicitly specify inverses."
    package: "ember-data"
    versions: ">=4.7.0 <5.3.13"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      ```js
      @belongsTo("folder", { async: false, inverse: "children" }) parent;
      @hasMany("folder", { async: false, inverse: "parent" }) children;
      ```

      Use `inverse: null` if the two sides are not connected, as with "similar products".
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
        import Model, { hasMany } from '@ember-data/model';

        export default class UserModel extends Model {
          @hasMany('user') friends;
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { inject as service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.createRecord('user').get('friends');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - ember-data-relationship-options-required
---

When both sides are the same model, ember-data can't tell which field belongs to which.
