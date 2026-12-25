---
title: "`scopedClass` reaches the browser"
stage: runtime
messages:
  - text: "scopedClass is not available at runtime. Cannot do anything with ${className}. If you see this message, there could be two reasons: 1) No CSS file associated with this component, or 2) The build transforms are not installed."
    package: "ember-scoped-css"
    versions: ">=0.20.0"
  - text: "scopedClass is not available at runtime. Cannot do anything with ${className}"
    package: "ember-scoped-css"
    versions: ">=0.17.0 <0.20.0"
fixes:
  - kind: change-config
    steps: |
      Add both Babel plugins. `scopedCSS()` handles the helper in JavaScript, and `scopedCSS.template({})` handles it in templates.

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
affects:
  - packages:
      ember-scoped-css: ">=0.17.0"
reproductions:
  - packages:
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
      app/templates/application.gjs: |
        import { scopedClass } from "ember-scoped-css";

        <template><p class={{scopedClass "hi"}}>Hello</p></template>
      app/templates/application.css: |
        .hi {
          color: red;
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - scoped-css-vite-plugin-missing
  - scoped-class-argument
---

`scopedClass("name")` is not a real function. The build replaces it with the new class name. When the build does not do that, the call runs in the browser and throws.

With `scopedCSS()` in the Babel config and no `scopedCSS.template({})`, the error is `Attempted to use a value as a helper, but it was not an object or function` instead, because the import is gone and the call in the template is not.
