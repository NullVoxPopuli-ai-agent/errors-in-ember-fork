---
title: "The URL does not match any route"
stage: runtime
messages:
  - text: "UnrecognizedURLError"
    package: "ember-source"
    versions: ">=3.0.0"
    note: "What the console shows when you open a URL that has no route. Chrome puts `Uncaught (in promise)` before it, and no explanation after it."
  - text: "The URL '${message}' did not match any routes in your application"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "URL ${url} was not recognized"
    package: "ember-source"
    versions: ">=3.6.0"
fixes:
  - kind: change-code
    steps: |
      Check `app/router.js`. To show a page of your own, add a route for everything that is left:

      ```js
      Router.map(function () {
        this.route("not-found", { path: "/*path" });
      });
      ```
  - kind: change-config
    when: "The app is not at the root of the domain"
    steps: |
      Set `rootURL` in `config/environment.js` to the folder that the app is in, with a slash at both ends.
reproductions:
  - packages:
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
        }

        Router.map(function () {
          this.route("cart");
        });
    run: pnpm dev
    result: Open `/missing`, and look at the browser console.
related:
  - rooturl-problems
---

Ember compares the path of the URL with the routes in the router, in order.

The first message comes from opening the URL in the browser. The one with the URL in it comes from a call such as `router.transitionTo("/missing")`.
