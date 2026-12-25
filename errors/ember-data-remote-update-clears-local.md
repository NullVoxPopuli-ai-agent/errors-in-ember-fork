---
title: "Updates from the server change unsaved relationships in a new way"
stage: runtime
messages:
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} hasMany relationship but will not be once this deprecation is resolved by opting into the new behavior:

      	Added: [${map}]
      	Removed: [${map}]
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} belongsTo relationship but will not be once this deprecation is resolved:

      	Added: ${localStateLid}
      	Removed: ${existingStateLid}
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} belongsTo relationship but will not be once this deprecation is resolved:

      	Added: ${localStateLid}
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} belongsTo relationship but will not be once this deprecation is resolved:

      	Removed: ${existingStateLid}
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
  - text: |-
      WarpDrive is changing the default semantics of updates to the remote state of relationships.

      The following local state was cleared from the <${identifierType}>.${key} belongsTo relationship but will not be once this deprecation is resolved:
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-relationship-remote-update-clearing-local-state`."
fixes:
  - kind: change-config
    steps: |
      Test that unsaved changes of a relationship may stay when new data arrives from the server. To throw them away as before, call `store.cache.rollbackRelationships(recordIdentifierFor(record))`. Then turn the old behavior off with `resetOnRemoteUpdate: false` on the relationship, or for the whole app with the build option that the guide names.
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
        import Model, { hasMany } from '@ember-data/model';

        export default class UserModel extends Model {
          @hasMany('pet', { async: false, inverse: null }) pets;
        }
      app/models/pet.js: |
        import Model from '@ember-data/model';

        export default class PetModel extends Model {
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
            const user = this.store.push({
              data: { id: '1', type: 'user', relationships: { pets: { data: [] } } },
            });

            user.pets.push(this.store.push({ data: { id: '1', type: 'pet' } }));

            return this.store.push({
              data: { id: '1', type: 'user', relationships: { pets: { data: [] } } },
            });
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-relationship-remote-update-clearing-local-state
---

Attributes have always kept unsaved changes. Relationships did not, and are being made the same.
