---
title: "No route or controller handled an action"
stage: runtime
messages:
  - text: "Nothing handled the action '${name}'. If you did handle the action, this error can be caused by returning true from an action handler in a controller, causing the action to bubble."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Can't trigger action '${name}' because your app hasn't finished transitioning into its first route. To trigger an action on destination routes during a transition, you can call `.send()` on the `Transition` object passed to the `model/beforeModel/afterModel` hooks."
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Call a method instead of sending an action by name. A shared method belongs in a service.

      If you keep `send`, check that the `actions` hash of the current route, one of its parents or the controller has the name. A handler that returns `true` passes the action up, so the last one must not return `true`.
reproductions:
  - packages:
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
          activate() {
            this.send("save");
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
          this.route("other");
        });
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - target-action-support-deprecated
---

`send` passes the action from the controller to the route, and then up to the application route. Nobody on that path had a handler with that name.
