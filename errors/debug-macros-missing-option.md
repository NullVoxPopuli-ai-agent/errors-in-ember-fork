---
title: "`deprecate` is missing its `id` or `until`"
stage: build
messages:
  - text: 'deprecate''s meta information requires an "id" field.'
    package: "babel-plugin-debug-macros"
    versions: ">=0.0.3"
  - text: 'deprecate''s meta information requires an "until" field.'
    package: "babel-plugin-debug-macros"
    versions: ">=0.0.3 <0.3.4"
fixes:
  - kind: change-code
    steps: |
      ```js
      deprecate("Use save() instead of store().", false, {
        id: "my-addon.store-method",
        for: "my-addon",
        since: { available: "2.1.0", enabled: "2.1.0" },
        until: "3.0.0",
      });
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
      babel-plugin-debug-macros: "2.0.1"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 babel-plugin-debug-macros@2.0.1
    files:
      app/run.js: |
        import { deprecate } from "@ember/debug";

        deprecate("Use the new cart", false, { until: "1.0.0" });
      app/templates/application.gjs: |
        import "../run";

        <template>Loaded</template>
    run: NODE_ENV=production pnpm build
related:
  - deprecate-call-missing-options
---

Tools such as `ember-cli-deprecation-workflow` group and hide warnings by `id`, so it can't be left out.
