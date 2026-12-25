---
title: "Query params are mapped wrong"
stage: runtime
messages:
  - text: "You're not allowed to have more than one controller property map to the same query param key, but both `${scopedPropertyName}` and `${scopedPropertyName}` map to `${urlKey}`. You can fix this by mapping one of the controller properties to a different query param key via the `as` config option, e.g. `${prop}: { as: 'other-${prop}' }`"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You passed the `${presentProp}` query parameter during a transition into ${routeName}, please update to ${urlKey}"
    package: "ember-source"
    versions: ">=2.15.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You passed in `${value}` as the value for `${key}` but `${key}` cannot be an Array"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "[BUG] missing query parameter configuration for ${propName}"
    package: "ember-source"
    versions: ">=4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Give each query param its own key, and use the key of the URL in links and transitions.

      ```js
      queryParams = [{ page: "p" }];
      // this.router.transitionTo({ queryParams: { p: 2 } });
      ```

      If a parent and a child route both have `page`, name them `parent_page` and `child_page`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/app.js: |
        import Application from "@ember/application";

        export default class App extends Application {
          modules = {
            ...import.meta.glob("./router.*", { eager: true }),
            ...import.meta.glob("./controllers/**/*", { eager: true }),
            ...import.meta.glob("./templates/**/*", { eager: true }),
          };
        }
      app/controllers/application.js: |
        import Controller from "@ember/controller";

        export default class ApplicationController extends Controller {
          queryParams = ["page"];
          page = 1;
        }
      app/controllers/index.js: |
        import Controller from "@ember/controller";

        export default class IndexController extends Controller {
          queryParams = ["page"];
          page = 1;
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Query params of all active routes share one URL, so each key can be there once.
