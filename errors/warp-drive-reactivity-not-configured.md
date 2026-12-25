---
title: "WarpDrive does not know about Ember's reactivity"
stage: runtime
messages:
  - text: "Signal hooks not configured"
    package: "@warp-drive/core"
    versions: ">=5.6.0"
    note: "In development builds only. The console can show `Error while processing route: ${route}` before it."
  - text: |-
      Using WarpDrive with EmberJS requires configuring it to use Ember's reactivity system.
      Previously this was provided by installing the package '@ember-data/tracking', but this package is now deprecated.
    package: "@ember-data/store"
    note: "The first lines of a deprecation warning, with the id `warp-drive.deprecate-tracking-package`. Seen with 5.8.1 and 5.8.2."
fixes:
  - kind: change-code
    steps: |
      Install `@warp-drive/ember`, in the same version as your other `@warp-drive/*` and `@ember-data/*` packages. Import its setup in `app/app.js` or `app/app.ts`, above the other imports:

      ```js
      import "@warp-drive/ember/install";
      ```
  - kind: change-config
    when: The import is there, and the deprecation still shows
    steps: |
      The warning does not go away by itself. Mark it as resolved where your app calls `setConfig`, in `ember-cli-build.mjs` or in the Babel config:

      ```js
      setConfig(app, dirname(fileURLToPath(import.meta.url)), {
        deprecations: {
          DEPRECATE_TRACKING_PACKAGE: false,
        },
      });
      ```

      Do this only after you added the import. The flag also removes the code that sets up `@ember-data/tracking` for you.
reproductions:
  - title: "The error, with `compatWith` in the config"
    packages:
      ember-data: "5.8.2"
      "@warp-drive/core": "5.8.2"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-data@5.8.2 @warp-drive/core@5.8.2
    files:
      app/services/store.js: |
        export { default } from "ember-data/store";
      app/routes/application.js: |
        import Route from "@ember/routing/route";
        import { service } from "@ember/service";

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.peekAll("user");
          }
        }
    run: |
      sed -i '/@warp-drive\/ember\/install/d' app/app.js
      pnpm start
    result: Open the page, and look at the browser console.
  - title: "The deprecation, without `compatWith`"
    packages:
      ember-data: "5.8.2"
      "@warp-drive/core": "5.8.2"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-data@5.8.2 @warp-drive/core@5.8.2
    files:
      app/services/store.js: |
        export { default } from "ember-data/store";
      app/routes/application.js: |
        import Route from "@ember/routing/route";
        import { service } from "@ember/service";

        export default class ApplicationRoute extends Route {
          @service store;

          model() {
            return this.store.peekAll("user");
          }
        }
    run: |
      sed -i '/@warp-drive\/ember\/install/d' app/app.js
      sed -i '/compatWith/d' ember-cli-build.mjs
      pnpm start
    result: Open the page, and look at the browser console.
related:
  - warp-drive-build-config-missing
  - warp-drive-multiple-copies
links:
  - title: "RFC 1075: WarpDrive package unification"
    url: https://rfcs.emberjs.com/id/1075-warp-drive-package-unification/
---

WarpDrive works with more than one framework, so something has to connect it to the reactivity of Ember. `@ember-data/tracking` did that before, and `@warp-drive/ember/install` does it now.

While the deprecation is active, WarpDrive still sets up `@ember-data/tracking` for you and prints the warning. With `compatWith: "5.8"` or the flag in `setConfig`, it does neither.

Without either package set up, the first list or record that WarpDrive makes fails. That is often in a route, so most acceptance tests fail with the same message. An upgrade that replaces `ember-data/store` with `useLegacyStore` and removes `@ember-data/tracking` can cause it.
