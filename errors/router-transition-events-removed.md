---
title: "`didTransition` and `willTransition` were removed from the router"
stage: runtime
messages:
  - text: 'You attempted to listen to the "didTransition" event which is deprecated. Please inject the router service and listen to the "routeDidChange" event.'
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-router-events`."
  - text: 'You attempted to listen to the "willTransition" event which is deprecated. Please inject the router service and listen to the "routeWillChange" event.'
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-router-events`."
  - text: 'You attempted to override the "didTransition" method which is deprecated. Please inject the router service and listen to the "routeDidChange" event.'
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-router-events`."
  - text: 'You attempted to override the "didTransition" method which has been deprecated. Please inject the router service and listen to the "routeDidChange" event.'
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'You attempted to override the "willTransition" method which is deprecated. Please inject the router service and listen to the "routeWillChange" event.'
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-router-events`."
  - text: 'You attempted to override the "willTransition" method which has been deprecated. Please inject the router service and listen to the "routeWillChange" event.'
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Listen to the router service.

      ```js
      @service router;

      constructor() {
        super(...arguments);
        this.router.on("routeDidChange", (transition) => {
          // transition.from and transition.to
        });
      }
      ```

      `routeWillChange` replaces `willTransition`. The `willTransition` action on a route still works.
reproductions:
  - title: 'You attempted to override the "didTransition" method which has been deprecated. Please…'
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/router.js: |
        import EmberRouter from "@embroider/router";
        import config from "#config";

        export default class Router extends EmberRouter {
          location = config.locationType;
          rootURL = config.rootURL;

          didTransition() {}
        }

        Router.map(function () {

        });
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: 'You attempted to override the "didTransition" method which is deprecated. Please inject…'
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

          didTransition() {
            super.didTransition(...arguments);
          }
        }

        Router.map(function () {

        });
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-router-events
---

The router service has had public events since ember-source 3.6, and the hooks on the router itself were deprecated at the same time. From 4.0 on, overriding them is an error.
