---
title: "The config of ember-scoped-css is for another version"
stage: build
messages:
  - text: 'Package subpath ''./build'' is not defined by "exports" in ${path}/ember-scoped-css/package.json'
    package: "node"
    note: "With ember-scoped-css 2.0.0 or newer, and the config of an older version. Node adds which config file has the import."
  - text: 'Package subpath ''./babel-plugin'' is not defined by "exports" in ${path}/ember-scoped-css/package.json'
    package: "node"
    note: "With ember-scoped-css 2.0.0 or newer."
  - text: 'Package subpath ''./babel'' is not defined by "exports" in ${path}/ember-scoped-css/package.json'
    package: "node"
    note: "With ember-scoped-css 0.24 to 1.1, and the config of version 2 or newer."
  - text: 'Missing "./vite" specifier in "ember-scoped-css" package'
    package: "vite"
    note: "With ember-scoped-css 0.21 or older, which has no Vite plugin."
  - text: "The requested module 'ember-scoped-css' does not provide an export named 'scopedCSS'"
    package: "node"
    note: "The import has no `/vite`, `/babel` or `/rollup` at its end."
fixes:
  - kind: change-config
    when: "The app has version 2 or newer"
    steps: |
      With ember-scoped-css 2.0.0 or newer, each tool has its own import:

      ```js
      // vite.config.mjs
      import { scopedCSS } from "ember-scoped-css/vite";

      export default defineConfig({
        plugins: [scopedCSS() /* , … */],
      });
      ```

      ```js
      // babel.config.mjs
      import { scopedCSS } from "ember-scoped-css/babel";

      export default {
        plugins: [
          scopedCSS(),
          [
            "babel-plugin-ember-template-compilation",
            { transforms: [scopedCSS.template({}) /* , … */] },
          ],
        ],
      };
      ```

      In a v2 addon, `scopedCSS` from `ember-scoped-css/rollup` replaces `scopedCssUnplugin.rollup()`.
  - kind: change-config
    when: "The app stays on version 0.22 to 1.1"
    steps: |
      Version 0.22 to 1.1 has the same Vite plugin, and gets the template transform from `ember-scoped-css/build`:

      ```js
      // babel.config.mjs
      import * as scopedCSS from "ember-scoped-css/build";

      // in the options of babel-plugin-ember-template-compilation
      transforms: [scopedCSS.templatePlugin({})],
      ```
  - kind: upgrade-addon
    when: "`./vite` is missing"
    package: "ember-scoped-css"
    version: "^3.5.4"
    steps: |
      Then use the config for version 2 and newer.
affects:
  - packages:
      ember-scoped-css: "*"
reproductions:
  - title: "The old Babel config with version 3"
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
      sed -i '1i import * as scopedCSS from "ember-scoped-css/build";' babel.config.js
      sed -i 's|transforms: \[|transforms: [scopedCSS.templatePlugin({}), |' babel.config.js
      pnpm vite build
  - title: "The new Babel config with version 1"
    packages:
      ember-source: "7.5.0"
      ember-scoped-css: "1.1.1"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-scoped-css@1.1.1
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
      sed -i 's|transforms: \[|transforms: [scopedCSS.template({}), |; s|plugins: \[\[|plugins: [scopedCSS(), [|' babel.config.js
      pnpm vite build
  - title: "A version without a Vite plugin"
    packages:
      ember-source: "7.5.0"
      ember-scoped-css: "0.21.6"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-scoped-css@0.21.6
    files:
      vite.config.mjs: |
        import { defineConfig } from "vite";
        import { ember } from "@nullvoxpopuli/ember-vite";
        import { scopedCSS } from "ember-scoped-css/vite";

        export default defineConfig({
          plugins: [scopedCSS(), ember()],
        });
    run: pnpm vite build
related:
  - scoped-css-without-classic-build
  - scoped-css-template-plugin-not-called
links:
  - title: "ember-scoped-css: which versions fit together"
    url: https://github.com/auditboard/ember-scoped-css#compatibility
---

ember-scoped-css moved its files several times. A config that you copy from a blog post, another app, or an older README can name files that your version does not have.

| Version       | Vite    | Babel and templates | Rollup    | Classic build and webpack |
| ------------- | ------- | ------------------- | --------- | ------------------------- |
| 0.10 to 0.21  | no      | no                  | `/build`  | ember-scoped-css-compat   |
| 0.22 to 0.24  | `/vite` | `/build`            | `/build`  | ember-scoped-css-compat   |
| 1.0 and 1.1   | `/vite` | `/build`            | `/build`  | no                        |
| 2.0 and newer | `/vite` | `/babel`            | `/rollup` | no                        |
