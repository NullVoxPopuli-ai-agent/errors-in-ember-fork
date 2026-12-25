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
    versions: ">=3.28.12 <4.0.0 || >=4.0.1 <4.1.0 || >=4.2.0 <6.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      You used the dynamic segment `${name}_id` in your route `${routeName}` for which Ember requires you provide a data-loading implementation. Commonly, that is done by adding a model hook implementation on the route (`model({${name}_id}) {`) or by injecting an implemention of a data store: `@service store;`.

      Rarely, applications may attempt to use a legacy behavior where the model class (in this case `${name}`) is resolved and the `find` method on that class is invoked to load data. In this application, a model of `${name}` was found but it did not provide a `find` method. You should not add a `find` method to your model. Instead, please implement an appropriate `model` hook on the `${routeName}` route.
    package: "ember-source"
    versions: ">=3.28.12 <4.0.0 || >=4.0.1 <4.1.0 || >=4.2.0 <6.3.0"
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
reproductions:
  - packages:
      ember-source: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
    files:
      config/optional-features.json: |
        {
          "application-template-wrapper": false,
          "default-async-observers": true,
          "jquery-integration": false,
          "template-only-glimmer-components": true,
          "no-implicit-route-model": false
        }
      app/router.js: |
        import EmberRouter from '@ember/routing/router';
        import config from 'my-app/config/environment';

        export default class Router extends EmberRouter {
          location = config.locationType;
          rootURL = config.rootURL;
        }

        Router.map(function () {
          this.route('post', { path: '/posts/:post_id' });
        });
      app/routes/post.js: |
        import Route from '@ember/routing/route';

        export default class PostRoute extends Route {}
    run: npx ember serve
    result: Open `/posts/1`, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-implicit-route-model
---

A route with a dynamic segment such as `:post_id` and no `model` hook used to call `store.find("post", id)` by itself. ember-source 5.3 deprecated that.

In a new app, ember-source 5.7 to 6.2 only does this when the optional feature `no-implicit-route-model` is `false`. From 6.3 on there is no error: the model of such a route is `undefined`.
