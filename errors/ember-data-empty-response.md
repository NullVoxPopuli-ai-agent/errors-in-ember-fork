---
title: "The server returned an empty string"
stage: runtime
messages:
  - text: "The server returned an empty string for ${type} ${url}, which cannot be parsed into a valid JSON. Return either null or {}."
    package: "ember-data"
    versions: ">=2.6.0"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      Answer with status 204 when there is no body. If the status is 200, send `{}` or `null` as JSON.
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
        import JSONAPIAdapter from '@ember-data/adapter/json-api';

        export default class ApplicationAdapter extends JSONAPIAdapter {

        }
      public/users/1: ""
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

An empty string is not valid JSON.
