---
title: "`store.hasRecordForId` is deprecated"
stage: runtime
messages:
  - text: "store.hasRecordForId has been deprecated in favor of store.peekRecord"
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-has-record-for-id`."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -if (this.store.hasRecordForId("post", id)) {
      +if (this.store.peekRecord("post", id)) {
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
            return this.store.hasRecordForId('user', '1');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-has-record-for-id
---

Both answer the same question without a request.
