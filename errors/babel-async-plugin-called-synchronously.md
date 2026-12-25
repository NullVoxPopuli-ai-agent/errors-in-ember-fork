---
title: An old addon runs your app's Babel config, which is asynchronous
stage: build
messages:
  - text: '[BABEL] unknown file: You appear to be using an async plugin/preset, but Babel has been called synchronously (While processing: "${path}")'
    package: "@babel/core"
    note: "Reproduced with ember-composable-helpers 5.0.0 and @babel/core 7.29. The stack trace names the addon: `ember-composable-helpers/lib/strip-bad-reexports.js`."
fixes:
  - kind: migrate-off-addon
    when: "The stack trace names `ember-composable-helpers`"
    package: ember-composable-helpers
    replacement: "@nullvoxpopuli/ember-composable-helpers"
    url: https://github.com/NullVoxPopuli/ember-composable-helpers
    steps: |
      Install the replacement, and import each helper from it.
  - kind: change-code
    when: The stack trace names another addon
    steps: |
      Upgrade or replace the addon. A pin of `ember-cli-htmlbars` does not help.
reproductions:
  - packages:
      ember-composable-helpers: "5.0.0"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-composable-helpers@5.0.0
    run: pnpm vite build
related:
  - embroider-vite-prebuild-failed
---

`ember-composable-helpers` 5 calls Babel by itself while it builds. Babel then also loads the `babel.config.mjs` of the app, which has the asynchronous plugin that compiles templates. The addon used the synchronous Babel API, so Babel stops.

This error appears with Vite apps, because older apps had no Babel config file of their own.
