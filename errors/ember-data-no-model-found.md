---
title: "ember-data has no model with this name"
stage: runtime
messages:
  - text: "No model was found for '${modelName}'"
    package: "ember-data"
    versions: ">=2.3.0 <3.15.0 || >=4.12.8 <5.0.0 || >=5.3.0"
  - text: "Encountered a relationship identifier with type '${dataType}' for the ${kind} relationship '${key}' on ${internalModel}, Expected a json-api identifier with type '${metaType}'. No model was found for '${dataType}'."
    package: "ember-data"
    versions: ">=3.4.0 <3.28.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "No model was found for '${type}' and no schema handles the type"
    package: "ember-data"
    versions: ">=3.15.0"
  - text: "Encountered a relationship identifier with type '${dataType}' for the ${kind} relationship '${key}' on <${identifierType}:${identifierId}>, Expected a json-api identifier with type '${metaType}'. No model was found for '${dataType}'."
    package: "ember-data"
    versions: ">=3.28.0 <4.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Encountered a relationship identifier with type '${dataType}' for the ${kind} relationship '${key}' on <${identifierType}:${identifierId}>, Expected an identifier with type '${metaType}'. No model was found for '${dataType}'."
    package: "ember-data"
    versions: ">=4.12.0 <5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "No schema defined for ${type}"
    package: "ember-data"
    versions: ">=5.6.0"
  - text: "No resource registered with name '${resourceType}'"
    package: "ember-data"
    versions: ">=5.6.0"
  - text: "Missing Schema: Encountered a relationship identifier { type: '${dataType}', id: '${dataId}' } for the '${identifierType}.${key}' ${kind} relationship on <${identifierType}:${identifierId}>, but no schema exists for that type."
    package: "ember-data"
    versions: ">=5.0.0"
  - text: "Missing Schema: Encountered a relationship identifier with type '${dataType}' for the ${kind} relationship '${key}' on <${identifierType}:${identifierId}>, Expected an identifier with type '${metaType}'. No schema was found for '${dataType}'."
    package: "ember-data"
    versions: ">=5.0.0"
fixes:
  - kind: change-code
    when: "You use `@ember-data/model`"
    steps: |
      The name is the file name in `app/models`, in singular and with dashes: `blog-post` for `app/models/blog-post.js`. If the name comes from the server, change it in the serializer:

      ```js
      modelNameFromPayloadKey(key) {
        return key === "articles" ? "blog-post" : super.modelNameFromPayloadKey(key);
      }
      ```
  - kind: change-code
    when: "You use WarpDrive schemas"
    steps: |
      Register the schema when the store is made: `store.schema.registerResources([BlogPostSchema])`. The `type` in the payload has to be the same as the `type` of the schema.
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
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.createRecord('user');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

The type can come from your code, from a payload or from a relationship. The message shows the name after ember-data changed it to its normal form.
