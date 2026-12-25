---
title: "The Vite plugin of ember-scoped-css is missing"
stage: build
messages:
  - text: "Could not resolve './${name}.ember-scoped.css?css=${css}' in ${file}"
    package: "rolldown"
    note: "An `[UNRESOLVED_IMPORT]`. The file is a component with `<style scoped>`."
fixes:
  - kind: change-config
    steps: |
      Add the plugin to the Vite config. The one in the Babel config is not enough.

      ```js
      // vite.config.mjs
      import { scopedCSS } from "ember-scoped-css/vite";

      export default defineConfig({
        plugins: [scopedCSS() /* , … */],
      });
      ```
affects:
  - packages:
      ember-scoped-css: ">=2.0.0"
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
      app/templates/application.gjs: |
        <template>
          <p class="hi">Hello</p>

          <style scoped>
            .hi {
              color: red;
            }
          </style>
        </template>
    run: |
      sed -i '1i import { scopedCSS } from "ember-scoped-css/babel";' babel.config.js
      sed -i 's|transforms: \[|transforms: [scopedCSS.template({}), |; s|plugins: \[\[|plugins: [scopedCSS(), [|' babel.config.js
      pnpm vite build
related:
  - scoped-class-not-available-at-runtime
---

The Babel plugin takes the CSS out of the template and imports it from a file that does not exist. The Vite plugin answers that import.

With the CSS in its own file next to the component there is no error, but the styles do not apply, because the class names change only in the template. With the Vite plugin and no template plugin, they change only in the CSS, or nowhere.
