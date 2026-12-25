---
title: "The template plugin of ember-scoped-css is not called with options"
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'additionalRoots')"
    package: "ember-scoped-css"
    versions: ">=2.0.0"
    note: "The config has `scopedCSS.template()`, without `{}`."
  - text: "Cannot read properties of undefined (reading 'Program')"
    package: "ember-source"
    note: "With ember-scoped-css 0.22 to 1.1. The config has `scopedCSS.templatePlugin`, without `({})`."
fixes:
  - kind: change-config
    steps: |
      Call it with an object, even when it is empty:

      ```diff
      -transforms: [scopedCSS.template()],
      +transforms: [scopedCSS.template({})],
      ```

      With ember-scoped-css 0.22 to 1.1:

      ```diff
      -transforms: [scopedCSS.templatePlugin],
      +transforms: [scopedCSS.templatePlugin({})],
      ```
affects:
  - packages:
      ember-scoped-css: ">=0.22.0"
reproductions:
  - title: "Version 3"
    packages:
      ember-source: "7.5.0"
      ember-scoped-css: "3.5.4"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-scoped-css@3.5.4
    files:
      vite.config.mjs: |
        import { defineConfig } from "vite";
        import { ember } from "@nullvoxpopuli/ember-vite";
        import { scopedCSS } from "ember-scoped-css/vite";

        export default defineConfig({
          plugins: [scopedCSS(), ember()],
        });
    run: |
      sed -i '1i import { scopedCSS } from "ember-scoped-css/babel";' babel.config.js
      sed -i 's|transforms: \[|transforms: [scopedCSS.template(), |; s|plugins: \[\[|plugins: [scopedCSS(), [|' babel.config.js
      pnpm vite build
  - title: "Version 0.24"
    packages:
      ember-source: "7.5.0"
      ember-scoped-css: "0.24.3"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-scoped-css@0.24.3
    files:
      vite.config.mjs: |
        import { defineConfig } from "vite";
        import { ember } from "@nullvoxpopuli/ember-vite";
        import { scopedCSS } from "ember-scoped-css/vite";

        export default defineConfig({
          plugins: [scopedCSS(), ember()],
        });
    run: |
      sed -i '1i import * as scopedCSS from "ember-scoped-css/build";' babel.config.js
      sed -i 's|transforms: \[|transforms: [scopedCSS.templatePlugin, |' babel.config.js
      pnpm vite build
related:
  - scoped-css-config-from-another-version
---

The function that you import makes the template plugin. It reads its options without a check, so it needs an object. The other function, `scopedCSS()`, works without one.
