---
title: "A transition was aborted"
stage: test
messages:
  - text: "TransitionAborted"
    package: "ember-source"
    versions: ">=3.24.7"
fixes:
  - kind: change-code
    when: "It happens in the app"
    steps: |
      A second transition started before the first one ended. That is normal for a redirect. Call `transitionTo` from the router service without aborting first, and ignore the rejected promise if you await it.

      ```js
      try {
        await this.router.transitionTo("dashboard");
      } catch (error) {
        if (error.name !== "TransitionAborted") throw error;
      }
      ```
  - kind: change-code
    when: "It happens in a test"
    steps: |
      `visit()` rejects when a route aborts the transition and starts another. Remove `transition.abort()` before `this.router.transitionTo(…)`, because the new transition replaces the old one by itself.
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
      app/routes/index.js: |
        import Route from "@ember/routing/route";
        import { service } from "@ember/service";

        export default class IndexRoute extends Route {
          @service router;

          beforeModel() {
            this.router.transitionTo("cart");
          }
        }
      app/templates/application.gjs: |
        import Component from "@glimmer/component";
        import { service } from "@ember/service";
        import { on } from "@ember/modifier";

        export default class Application extends Component {
          @service router;

          open = async () => {
            await this.router.transitionTo("index");
          };

          <template>
            <button type="button" {{on "click" this.open}}>Open</button>
            {{outlet}}
          </template>
        }
    run: pnpm dev
    result: Click the button, and look at the browser console.
---

Ember runs one transition at a time.
