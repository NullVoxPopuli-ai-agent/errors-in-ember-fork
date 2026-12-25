---
title: "The string helpers of WarpDrive 5.8 do not load in the Vite dev server"
stage: boot
messages:
  - text: "The requested module '/node_modules/.vite/deps/@ember-data_request-utils_string.js?v=${hash}' does not provide an export named '${name}'"
    package: "@ember-data/request-utils"
    versions: ">=5.8.0 <5.9.0"
    note: "A `SyntaxError` in the browser, with the dev server only. Reproduced with 5.8.2."
fixes:
  - kind: realign-dependencies
    packages:
      ember-data: "^5.9.1"
      "@ember-data/request-utils": "^5.9.1"
      "@warp-drive/core": "^5.9.1"
      "@warp-drive/ember": "^5.9.1"
      "@warp-drive/utilities": "^5.9.1"
    steps: |
      Move every `ember-data`, `@ember-data/*` and `@warp-drive/*` package that you have together, because each one needs the exact version of the others.
reproductions:
  - packages:
      "@ember-data/request-utils": "5.8.2"
      "@warp-drive/utilities": "5.8.2"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 vite@8.4.6 @ember-data/request-utils@5.8.2 @warp-drive/utilities@5.8.2
    files:
      app/routes/application.js: |
        import Route from "@ember/routing/route";
        import { irregular } from "@ember-data/request-utils/string";

        irregular("person", "people");

        export default class ApplicationRoute extends Route {}
    run: pnpm start
    result: Open the page, and look at the browser console.
related:
  - warp-drive-ember-inflector-rules
  - warp-drive-multiple-copies
---

In 5.8, `@warp-drive/utilities/string` was published as CommonJS by mistake, although the package says that it has ES modules. `@ember-data/request-utils/string` exports everything from that file, and Vite loses the names on the way to the browser.

A production build works, so the app fails only in development.
