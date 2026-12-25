---
title: "A loaded record says that it belongs to another parent"
stage: runtime
messages:
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverse}.data in the payload from ${parentInternalModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data[${index}] in the payload specified <${relationshipDataType}:${relationshipDataId}> as its ${quotedInverse}, but should have specified ${expectedModel} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${parentInternalModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${expectedModel} and could be related to a different ${parentInternalModelModelName} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${expectedModel} so that ${parentInternalModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${expectedModel} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=3.5.0 <3.16.0"
    note: "A deprecation warning, with the id `mismatched-inverse-relationship-data-from-payload`."
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverse}.data in the payload from ${parentInternalModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data[${index}] in the payload specified ${value} as its ${quotedInverse}, but should have specified ${expectedModel} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${parentInternalModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${expectedModel} and could be related to a different ${parentInternalModelModelName} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${expectedModel} so that ${parentInternalModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${expectedModel} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=3.5.0 <3.16.0"
    note: "A deprecation warning, with the id `mismatched-inverse-relationship-data-from-payload`."
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverse}.data in the payload from ${parentInternalModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data in the payload specified <${relationshipDataType}:${relationshipDataId}> as its ${quotedInverse}, but should have specified ${expectedModel} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${parentInternalModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${expectedModel} and could be related to a different ${parentInternalModelModelName} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${expectedModel} so that ${parentInternalModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${expectedModel} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=3.5.0 <3.16.0"
    note: "A deprecation warning, with the id `mismatched-inverse-relationship-data-from-payload`."
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverse}.data in the payload from ${parentInternalModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data in the payload specified ${value} as its ${quotedInverse}, but should have specified ${expectedModel} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${parentInternalModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${expectedModel} and could be related to a different ${parentInternalModelModelName} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${expectedModel} so that ${parentInternalModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${expectedModel} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=3.5.0 <3.16.0"
    note: "A deprecation warning, with the id `mismatched-inverse-relationship-data-from-payload`."
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data[${index}] in the payload specified <${relationshipDataType}:${relationshipDataId}> as its ${quotedInverse}, but should have specified ${parentIdentifierType}:${parentIdentifierId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentIdentifierType}:${parentIdentifierId} and could be related to a different ${parentIdentifierType} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentIdentifierType}:${parentIdentifierId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentIdentifierType}:${parentIdentifierId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=4.3.0 <5.8.0"
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data[${index}] in the payload specified ${value} as its ${quotedInverse}, but should have specified ${parentIdentifierType}:${parentIdentifierId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentIdentifierType}:${parentIdentifierId} and could be related to a different ${parentIdentifierType} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentIdentifierType}:${parentIdentifierId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentIdentifierType}:${parentIdentifierId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=4.3.0 <5.8.0"
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data in the payload specified <${relationshipDataType}:${relationshipDataId}> as its ${quotedInverse}, but should have specified ${parentIdentifierType}:${parentIdentifierId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentIdentifierType}:${parentIdentifierId} and could be related to a different ${parentIdentifierType} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentIdentifierType}:${parentIdentifierId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentIdentifierType}:${parentIdentifierId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=4.3.0 <5.8.0"
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data in the payload specified ${value} as its ${quotedInverse}, but should have specified ${parentIdentifierType}:${parentIdentifierId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentIdentifierType}:${parentIdentifierId} and could be related to a different ${parentIdentifierType} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentIdentifierType}:${parentIdentifierId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentIdentifierType}:${parentIdentifierId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=4.3.0 <5.8.0"
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data[${index}] in the payload specified <${relationshipDataType}:${relationshipDataId}> as its ${quotedInverse}, but should have specified ${parentInternalModelModelName}:${parentInternalModelId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentInternalModelModelName}:${parentInternalModelId} and could be related to a different ${parentInternalModelModelName} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentInternalModelModelName}:${parentInternalModelId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentInternalModelModelName}:${parentInternalModelId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=3.16.0 <4.3.0"
    note: "A deprecation warning, with the id `mismatched-inverse-relationship-data-from-payload`."
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data[${index}] in the payload specified ${value} as its ${quotedInverse}, but should have specified ${parentInternalModelModelName}:${parentInternalModelId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentInternalModelModelName}:${parentInternalModelId} and could be related to a different ${parentInternalModelModelName} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentInternalModelModelName}:${parentInternalModelId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentInternalModelModelName}:${parentInternalModelId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=3.16.0 <4.3.0"
    note: "A deprecation warning, with the id `mismatched-inverse-relationship-data-from-payload`."
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data in the payload specified <${relationshipDataType}:${relationshipDataId}> as its ${quotedInverse}, but should have specified ${parentInternalModelModelName}:${parentInternalModelId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentInternalModelModelName}:${parentInternalModelId} and could be related to a different ${parentInternalModelModelName} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentInternalModelModelName}:${parentInternalModelId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentInternalModelModelName}:${parentInternalModelId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=3.16.0 <4.3.0"
    note: "A deprecation warning, with the id `mismatched-inverse-relationship-data-from-payload`."
  - text: |-
      Encountered mismatched relationship: Ember Data expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data in the payload specified ${value} as its ${quotedInverse}, but should have specified ${parentInternalModelModelName}:${parentInternalModelId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentInternalModelModelName}:${parentInternalModelId} and could be related to a different ${parentInternalModelModelName} record instead.
      Ember Data has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentInternalModelModelName}:${parentInternalModelId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentInternalModelModelName}:${parentInternalModelId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=3.16.0 <4.3.0"
    note: "A deprecation warning, with the id `mismatched-inverse-relationship-data-from-payload`."
  - text: |-
      Encountered mismatched relationship: WarpDrive expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data[${index}] in the payload specified <${dataType}:${dataId}> as its ${quotedInverse}, but should have specified ${parentIdentifierType}:${parentIdentifierId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentIdentifierType}:${parentIdentifierId} and could be related to a different ${parentIdentifierType} record instead.
      WarpDrive has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentIdentifierType}:${parentIdentifierId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentIdentifierType}:${parentIdentifierId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=5.8.0"
  - text: |-
      Encountered mismatched relationship: WarpDrive expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data[${index}] in the payload specified ${value} as its ${quotedInverse}, but should have specified ${parentIdentifierType}:${parentIdentifierId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentIdentifierType}:${parentIdentifierId} and could be related to a different ${parentIdentifierType} record instead.
      WarpDrive has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentIdentifierType}:${parentIdentifierId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentIdentifierType}:${parentIdentifierId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=5.8.0"
  - text: |-
      Encountered mismatched relationship: WarpDrive expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data in the payload specified <${dataType}:${dataId}> as its ${quotedInverse}, but should have specified ${parentIdentifierType}:${parentIdentifierId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentIdentifierType}:${parentIdentifierId} and could be related to a different ${parentIdentifierType} record instead.
      WarpDrive has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentIdentifierType}:${parentIdentifierId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentIdentifierType}:${parentIdentifierId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=5.8.0"
  - text: |-
      Encountered mismatched relationship: WarpDrive expected ${prefix}.relationships.${inverseKey}.data in the payload from ${expectedModel}.${kind}("${parentRelationshipName}") to include ${expected} but got ${got} instead.

      The <${type}:${id}> record loaded at data in the payload specified ${value} as its ${quotedInverse}, but should have specified ${parentIdentifierType}:${parentIdentifierId} (the record the relationship is being loaded from) as its ${quotedInverse} instead.
      This could mean that the response for ${expectedModel}.${kind}("${parentRelationshipName}") may have accidentally returned ${quotedType} records that aren't related to ${parentIdentifierType}:${parentIdentifierId} and could be related to a different ${parentIdentifierType} record instead.
      WarpDrive has corrected the <${type}:${id}> record's ${quotedInverse} relationship to ${parentIdentifierType}:${parentIdentifierId} so that ${expectedModel}.${kind}("${parentRelationshipName}") will include <${type}:${id}>.
      Please update the response from the server or change your serializer to either ensure that the response for only includes ${quotedType} records that specify ${parentIdentifierType}:${parentIdentifierId} as their ${quotedInverse}, or omit the ${quotedInverse} relationship from the response.
    package: "ember-data"
    versions: ">=5.8.0"
fixes:
  - kind: change-code
    steps: |
      Fix the response of the server. When you load the comments of post 1, each comment has to name post 1 as its `post`, or leave out that relationship.

      If you can't change the server, remove the wrong part in the serializer:

      ```js
      normalize(modelClass, resourceHash) {
        delete resourceHash.relationships?.post;
        return super.normalize(modelClass, resourceHash);
      }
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
        import Model, { hasMany } from '@ember-data/model';

        export default class UserModel extends Model {
          @hasMany('pet', { async: true, inverse: 'owner' }) pets;
        }
      app/models/pet.js: |
        import Model, { belongsTo } from '@ember-data/model';

        export default class PetModel extends Model {
          @belongsTo('user', { async: false, inverse: 'pets' }) owner;
        }
      app/adapters/application.js: |
        import JSONAPIAdapter from '@ember-data/adapter/json-api';

        export default class ApplicationAdapter extends JSONAPIAdapter {
          async findHasMany() {
            return {
              data: [
                {
                  id: '1',
                  type: 'pet',
                  relationships: { owner: { data: { id: '2', type: 'user' } } },
                },
              ],
            };
          }
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            const user = this.store.push({
              data: {
                id: '1',
                type: 'user',
                relationships: { pets: { links: { related: '/users/1/pets' } } },
              },
            });

            return user.pets;
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - ember-data-relationship-payload-shape
---

ember-data loaded a relationship from one side, and the records point somewhere else. Older versions corrected this with a warning. Newer ones stop.
