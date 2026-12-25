---
title: "`this.store` and other injected properties are undefined"
stage: runtime
messages:
  - text: "A value for the `store` property was injected onto a route via the owner API. Implicit injection via the owner API is now deprecated, please add an explicit injection for this value. If the injected value is a service, consider using the @service decorator."
    package: "ember-source"
    versions: ">=3.28.12 <4.0.0"
    note: "A deprecation warning, with the id `implicit-injections`."
  - text: "As of Ember 4.0.0, owner.inject no longer injects values into resolved instances, and calling the method has been deprecated. Since this method no longer does anything, it is fully safe to remove this injection. As an alternative to this API, you can refactor to explicitly inject `${property}` on `${fullName}`, or look it up directly using the `getOwner` API."
    package: "ember-source"
    versions: ">=4.0.0 <5.0.0"
    note: "A deprecation warning, with the id `remove-owner-inject`."
  - text: "Cannot read properties of undefined (reading 'findRecord')"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "The text of the browser. `this.store` is undefined in a route or a controller."
  - text: "A value was injected implicitly on the '${keyName}' property of an instance of ${obj}. Implicit injection is now deprecated, please add an explicit injection for this value. If the injected value is a service, consider using the @service decorator."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `implicit-injections`."
  - text: "A value was injected implicitly on the '${keyName}' property of an instance of ${obj}, overwriting the original value which was ${value}. Implicit injection is now deprecated, please add an explicit injection for this value. If the injected value is a service, consider using the @service decorator."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `implicit-injections`."
  - text: "A value was injected implicitly on the '${keyName}' tracked property of an instance of ${obj}, overwriting the original value which was ${value}. Implicit injection is now deprecated, please add an explicit injection for this value. If the injected value is a service, consider using the @service decorator."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `implicit-injections`."
  - text: "A value was injected implicitly on the '${keyName}' computed property of an instance of ${obj}. Implicit injection is now deprecated, please add an explicit injection for this value. If the injected value is a service, consider using the @service decorator."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `implicit-injections`."
fixes:
  - kind: change-code
    when: "Your class uses the property"
    steps: |
      Inject the service in each class that reads it.

      ```diff
       import Route from "@ember/routing/route";
      +import { service } from "@ember/service";

       export default class PostsRoute extends Route {
      +  @service store;
      +
         model() {
           return this.store.findAll("post");
         }
       }
      ```
  - kind: change-code
    when: "Your app calls `application.inject()` in an initializer"
    steps: |
      Delete the call. Turn the injected object into a service, and inject it where it is used.
reproductions:
  - title: "Cannot read properties of undefined (reading 'findRecord')"
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/routes/application.js: |
        import Route from "@ember/routing/route";

        export default class ApplicationRoute extends Route {
          model() {
            return this.store.findRecord("user", 1);
          }
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: "As of Ember 4.0.0, owner.inject no longer injects values into resolved instances, and…"
    packages:
      ember-source: "4.12.4"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
    files:
      app/initializers/cart.js: |
        export function initialize(application) {
          application.inject('route', 'cart', 'service:cart');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "A value for the `store` property was injected onto a route via the owner API. Implicit…"
    packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/initializers/cart.js: |
        export function initialize(application) {
          application.inject('route', 'store', 'service:store');
        }

        export default { initialize };
      app/routes/application.js: |
        import Route from '@ember/routing/route';

        export default class ApplicationRoute extends Route {
          model() {
            return this.store.peekAll('user');
          }
        }
      app/models/user.js: |
        import Model from '@ember-data/model';

        export default class UserModel extends Model {}
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: implicit-injections"
    url: https://deprecations.emberjs.com/id/implicit-injections
---

ember-data used to put `store` on every route and controller through `owner.inject`. ember-source 3.28 deprecated this, and from 4.0 on `inject` does nothing.
