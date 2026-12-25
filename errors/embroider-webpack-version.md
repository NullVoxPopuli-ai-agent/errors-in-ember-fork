---
title: "`@embroider/webpack` needs webpack 5"
stage: build
messages:
  - text: "@embroider/webpack requires webpack@^5.0.0, but found version ${version}"
    package: "@embroider/webpack"
    versions: ">=0.41.0"
  - text: "this version of ember-auto-import requires the app to have a dependency on webpack 5"
    package: "ember-auto-import"
    versions: ">=2.0.0 <2.0.2"
  - text: "[ember-auto-import] this version of ember-auto-import requires the app to have a dependency on webpack 5"
    package: "ember-auto-import"
    versions: ">=2.0.2"
fixes:
  - kind: change-config
    steps: |
      ```sh
      pnpm add --save-dev webpack@^5
      ```

      If the version is right already, another package brings webpack 4. Find it with `pnpm why webpack`.

      A new project does not need webpack. The app blueprint builds with Vite.
---

Both packages run webpack from your app, so that you can choose its version.
