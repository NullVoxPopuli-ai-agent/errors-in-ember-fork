---
title: "`store.adapterFor`, `pushPayload` and others are deprecated"
stage: runtime
messages:
  - text: "store.adapterFor is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the adapterFor hook and LegacyNetworkHandler from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.serializerFor is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the serializerFor hook and LegacyNetworkHandler from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.pushPayload is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the pushPayload and serializerFor hooks from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.normalize is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the normalize and serializerFor hooks from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.serializeRecord is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the serializeRecord and serializerFor hooks from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.query is deprecated. Use store.request instead."
    package: "@warp-drive/core"
    versions: ">=5.7.0"
  - text: "store.queryRecord is deprecated. Use store.request instead."
    package: "@warp-drive/core"
    versions: ">=5.7.0"
  - text: "store.findAll is deprecated. Use store.request instead."
    package: "@warp-drive/core"
    versions: ">=5.7.0"
  - text: "store.findRecord is deprecated. Use store.request instead."
    package: "@warp-drive/core"
    versions: ">=5.7.0"
  - text: "store.saveRecord is deprecated, please use store.request to initiate a save request instead."
    package: "@warp-drive/core"
    versions: ">=5.7.0"
  - text: "record.save is deprecated, please use store.request to initiate a request instead."
    package: "@warp-drive/legacy"
    versions: ">=5.7.0"
fixes:
  - kind: change-code
    steps: |
      Use builders and `store.request` in new code.

      ```js
      import { findRecord } from "@ember-data/json-api/request";

      const { content } = await this.store.request(findRecord("post", "1"));
      ```
  - kind: change-config
    when: "You want to keep adapters and serializers for now"
    steps: |
      Make the store with `useLegacyStore` from `@warp-drive/legacy`, which has the old methods.
reproductions:
  - packages:
      ember-source: "6.7.0"
      ember-data: "5.8.2"
    project: |
      pnpm dlx ember-cli@6.7.2 new my-app --blueprint @ember-tooling/classic-build-app-blueprint --pnpm --skip-git
      cd my-app
      pnpm add -D ember-data@5.8.2
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/services/store.js: |
        export { default } from 'ember-data/store';
      ember-cli-build.js: |
        'use strict';

        const EmberApp = require('ember-cli/lib/broccoli/ember-app');
        const { setConfig } = require('@warp-drive/core/build-config');

        module.exports = function (defaults) {
          const app = new EmberApp(defaults, {});

          setConfig(app, __dirname, { compatWith: '5.2' });

          return app.toTree();
        };
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.adapterFor('user');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "WarpDrive docs"
    url: https://docs.warp-drive.io
---

WarpDrive sends requests through handlers. Adapters and serializers only work through a handler for old code.
