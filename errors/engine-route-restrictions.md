---
title: "Code in an engine does something that only an app can do"
stage: runtime
messages:
  - text: "Programmatic transitions by URL cannot be used within an Engine. Please use the route name instead."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Defining a custom serialize method on an Engine route is not supported."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Defining a route serializer on route '${name}' outside an Engine is not allowed."
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Use route names in an engine. Put `serialize` in the engine's `routes.js`:

      ```js
      this.route("post", { path: "/:slug", serialize: (post) => ({ slug: post.slug }) });
      ```

      In an app, `serialize` stays on the route.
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
          this.route("post", { serialize: () => ({}) });
        });
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

An engine's routes load later than the app, so the router can't ask them for a URL before that.
