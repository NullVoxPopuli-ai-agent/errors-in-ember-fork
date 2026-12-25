---
title: "A `<style scoped>` tag is nested, repeated or incomplete"
stage: build
messages:
  - text: "<style scoped> tags must be at the root of the template, they cannot be nested"
    package: "ember-scoped-css"
    versions: ">=1.0.0"
  - text: "Only one <style scoped> is supported per template, but ${count} were found. Merge them into one."
    package: "ember-scoped-css"
    versions: ">=3.5.2"
  - text: "<style inline> is not valid. Please add the scoped attribute: <style scoped inline>"
    package: "ember-scoped-css"
    versions: ">=1.1.0"
fixes:
  - kind: change-code
    when: "The tag is nested"
    steps: |
      Move the tag out of the other elements, next to them:

      ```diff
       <template>
         <div class="card">
           Hello
      -    <style scoped>.card { color: red; }</style>
         </div>
      +
      +  <style scoped>.card { color: red; }</style>
       </template>
      ```
  - kind: change-code
    when: "There is more than one tag"
    steps: |
      Put all rules of the component in one `<style scoped>`.
  - kind: change-code
    when: "The tag has only `inline`"
    steps: |
      Write `<style scoped inline>`. `inline` only says where the CSS goes.
affects:
  - packages:
      ember-scoped-css: ">=1.0.0"
reproductions:
  - title: "Nested"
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
      app/templates/application.gjs: |
        <template>
          <div class="hi">
          <style scoped>
            .hi {
              color: red;
            }
          </style>
          </div>
        </template>
    run: |
      sed -i '1i import { scopedCSS } from "ember-scoped-css/babel";' babel.config.js
      sed -i 's|transforms: \[|transforms: [scopedCSS.template({}), |; s|plugins: \[\[|plugins: [scopedCSS(), [|' babel.config.js
      pnpm vite build
  - title: "Two tags"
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
      app/templates/application.gjs: |
        <template>
          <p class="hi">Hello</p>
          <style scoped>
            .hi {
              color: red;
            }
          </style>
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
  - title: "Only inline"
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
      app/templates/application.gjs: |
        <template>
          <p class="hi">Hello</p>
          <style inline>
            .hi {
              color: red;
            }
          </style>
        </template>
    run: |
      sed -i '1i import { scopedCSS } from "ember-scoped-css/babel";' babel.config.js
      sed -i 's|transforms: \[|transforms: [scopedCSS.template({}), |; s|plugins: \[\[|plugins: [scopedCSS(), [|' babel.config.js
      pnpm vite build
---

The styles belong to the whole component, so ember-scoped-css takes one tag from the top level of the template.
