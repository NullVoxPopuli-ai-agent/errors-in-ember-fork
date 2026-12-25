---
title: "`scopedClass` is renamed, or has an argument that is not a string"
stage: build
messages:
  - text: "The scopedClass import is a psuedo-helper, and may not be renamed as it is removed at build time."
    package: "ember-scoped-css"
    versions: ">=0.19.0"
  - text: "The scopedClass helper only accepts a single, non-dynamic, string literal argument."
    package: "ember-scoped-css"
    versions: ">=2.0.0"
fixes:
  - kind: change-code
    when: "The import has another name"
    steps: |
      Import it with its own name:

      ```diff
      -import { scopedClass as cls } from "ember-scoped-css";
      +import { scopedClass } from "ember-scoped-css";
      ```
  - kind: change-code
    when: "The argument is a variable or an expression"
    steps: |
      Write each class name out, and choose between the results:

      ```diff
      -const cls = scopedClass(isBig ? "big" : "small");
      +const cls = isBig ? scopedClass("big") : scopedClass("small");
      ```
affects:
  - packages:
      ember-scoped-css: ">=0.19.0"
reproductions:
  - title: "Another name"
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
        import { scopedClass as cls } from "ember-scoped-css";

        <template><p class={{cls "hi"}}>Hello</p></template>
      app/templates/application.css: |
        .hi {
          color: red;
        }
    run: |
      sed -i '1i import { scopedCSS } from "ember-scoped-css/babel";' babel.config.js
      sed -i 's|transforms: \[|transforms: [scopedCSS.template({}), |; s|plugins: \[\[|plugins: [scopedCSS(), [|' babel.config.js
      pnpm vite build
  - title: "A variable"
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
        import { scopedClass } from "ember-scoped-css";

        const name = "hi";
        const cls = scopedClass(name);

        <template><p class={{cls}}>Hello</p></template>
      app/templates/application.css: |
        .hi {
          color: red;
        }
    run: |
      sed -i '1i import { scopedCSS } from "ember-scoped-css/babel";' babel.config.js
      sed -i 's|transforms: \[|transforms: [scopedCSS.template({}), |; s|plugins: \[\[|plugins: [scopedCSS(), [|' babel.config.js
      pnpm vite build
related:
  - scoped-class-not-available-at-runtime
---

The build replaces `scopedClass("name")` with the new class name. It finds the call by its name, and reads the class name from the source code.
