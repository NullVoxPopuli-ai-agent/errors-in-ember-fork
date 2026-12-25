---
title: "`transitionTo` and `replaceWith` were removed from routes and controllers"
stage: runtime
messages:
  - text: "Calling ${methodName} on a ${frameworkClass} is deprecated. Use the RouterService instead."
    package: "ember-source"
    versions: ">=3.26.0 <5.0.0"
    note: "A deprecation warning, with the id `routing.transition-methods`."
  - text: "this.transitionTo is not a function"
    package: "ember-source"
    versions: ">=5.0.0"
    note: "The text of the browser."
  - text: "this.transitionToRoute is not a function"
    package: "ember-source"
    versions: ">=5.0.0"
    note: "The text of the browser, in a controller."
fixes:
  - kind: change-code
    steps: |
      Use the router service.

      ```diff
      +import { service } from "@ember/service";

       export default class LoginRoute extends Route {
      +  @service router;
      +
         afterModel() {
      -    this.transitionTo("dashboard");
      +    this.router.transitionTo("dashboard");
         }
       }
      ```
reproductions:
  - title: "this.transitionTo is not a function"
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
          beforeModel() {
            this.transitionTo("cart");
          }
        }
      app/router.js: |
        import EmberRouter from "@embroider/router";
        import config from "#config";

        export default class Router extends EmberRouter {
          location = config.locationType;
          rootURL = config.rootURL;
        }

        Router.map(function () {
          this.route("cart");
        });
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: "Calling ${methodName} on a ${frameworkClass} is deprecated. Use the RouterService instead."
    packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/router.js: |
        import EmberRouter from '@ember/routing/router';
        import config from 'my-app/config/environment';

        export default class Router extends EmberRouter {
          location = config.locationType;
          rootURL = config.rootURL;
        }

        Router.map(function () {
          this.route('cart');
        });
      app/routes/index.js: |
        import Route from '@ember/routing/route';

        export default class IndexRoute extends Route {
          beforeModel() {
            this.transitionTo('cart');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/routing-transition-methods
---

ember-source 3.26 deprecated these methods in favor of the router service, which works in every class. 5.0 removed them.
