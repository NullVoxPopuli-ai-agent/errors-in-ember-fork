---
title: "A relationship has the same record twice"
stage: runtime
messages:
  - text: |-
      ${reason} Found duplicates for the following records within the new state provided to `<${identifierType}:${identifierLid}>.${key}`
      	- ${map}
    package: "ember-data"
    versions: ">=4.12.8 <5.0.0 || >=5.3.13"
  - text: |-
      ${reason} This behavior is deprecated. Found duplicates for the following records within the new state provided to `<${identifierType}:${identifierLid}>.${key}`
      	- ${map}
    package: "ember-data"
    versions: ">=5.3.13"
    note: "A deprecation warning, with the id `ember-data:deprecate-many-array-duplicates`."
  - text: "Expected all entries in the relationship to be unique, found duplicates"
    package: "ember-data"
    versions: ">=5.3.0"
  - text: "Cannot add a resource that is already present"
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Expected all entries in the relationship ${definitionType}:${key} to be unique, see log for a list of duplicate entry indeces"
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-non-unique-relationship-entries`."
fixes:
  - kind: change-code
    steps: |
      Remove duplicates before you set the relationship, or check first:

      ```js
      if (!post.tags.includes(tag)) post.tags.push(tag);
      ```

      If the duplicates come from the server, fix the query there.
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
        import Model, { hasMany } from '@ember-data/model';

        export default class UserModel extends Model {
          @hasMany('pet', { async: false, inverse: null }) pets;
        }
      app/models/pet.js: |
        import Model from '@ember-data/model';

        export default class PetModel extends Model {
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            const pet = this.store.createRecord('pet');

            return this.store.createRecord('user', { pets: [pet, pet] });
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

A relationship is a set of records. Older versions dropped the second copy without telling you.
