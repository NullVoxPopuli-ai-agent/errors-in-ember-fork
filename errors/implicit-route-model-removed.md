---
title: "A route relied on Ember to load its model from the `_id` segment"
stage: runtime
messages:
  - text: "The API deprecated by deprecate-implicit-route-model was removed in ember-source 6.0.0. The message was: The implicit model loading behavior for routes is deprecated. Please define an explicit model hook for ${fullRouteName}.. Please see https://deprecations.emberjs.com/id/deprecate-implicit-route-model for more details."
    package: "ember-source"
    versions: ">=6.0.0 <6.3.0"
    note: "An error."
  - text: "The implicit model loading behavior for routes is deprecated. Please define an explicit model hook for ${fullRouteName}."
    package: "ember-source"
    versions: ">=5.3.0 <6.0.0"
    note: "A deprecation warning, with the id `deprecate-implicit-route-model`."
  - text: "You used the dynamic segment `${name}_id` in your route `${routeName}` for which Ember requires you provide a data-loading implementation. Commonly, that is done by adding a model hook implementation on the route (`model({${name}_id}) {`) or by injecting an implemention of a data store: `@service store;`."
    package: "ember-source"
    versions: ">=3.28.12 <4.0.0 || >=4.0.1 <4.1.0 || >=4.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      You used the dynamic segment `${name}_id` in your route `${routeName}` for which Ember requires you provide a data-loading implementation. Commonly, that is done by adding a model hook implementation on the route (`model({${name}_id}) {`) or by injecting an implemention of a data store: `@service store;`.

      Rarely, applications may attempt to use a legacy behavior where the model class (in this case `${name}`) is resolved and the `find` method on that class is invoked to load data. In this application, a model of `${name}` was found but it did not provide a `find` method. You should not add a `find` method to your model. Instead, please implement an appropriate `model` hook on the `${routeName}` route.
    package: "ember-source"
    versions: ">=3.28.12 <4.0.0 || >=4.0.1 <4.1.0 || >=4.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Write the `model` hook.

      ```js
      import Route from "@ember/routing/route";
      import { service } from "@ember/service";

      export default class PostRoute extends Route {
        @service store;

        model({ post_id }) {
          return this.store.findRecord("post", post_id);
        }
      }
      ```
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-implicit-route-model
---

A route with a dynamic segment such as `:post_id` and no `model` hook used to call `store.find("post", id)` by itself. ember-source 5.3 deprecated that.
