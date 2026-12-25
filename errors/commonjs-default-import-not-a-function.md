---
title: "The default import of a CommonJS package is an object with Vite"
stage: runtime
messages:
  - text: "${name} is not a function"
    package: vite
    note: "A `TypeError` in the browser, for a name that you import as a default. Reproduced with vite 8.4.6 and macro-decorators 0.1.2."
fixes:
  - kind: change-code
    steps: |
      Read `default` from what you import:

      ```diff
      -import macro from "macro-decorators";
      +import macroDecorators from "macro-decorators";
      +
      +const macro = macroDecorators.default;
      ```
  - kind: migrate-off-addon
    when: The package has no newer version
    package: macro-decorators
    steps: |
      Its last release is from before ES modules were common, and it is small. Copy the functions that you use into `app/utils/`, or replace each decorator with a getter.
reproductions:
  - packages:
      macro-decorators: "0.1.2"
      vite: "8.4.6"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 macro-decorators@0.1.2 vite@8.4.6
    files:
      app/routes/application.js: |
        import Route from "@ember/routing/route";
        import macro from "macro-decorators";

        const first = (key) => macro((obj) => obj[key][0]);

        export default class ApplicationRoute extends Route {
          names = ["Zoey", "Tomster"];

          @first("names") name;

          model() {
            return this.name;
          }
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - auto-import-not-resolvable
  - store-method-is-not-a-function-3-28-7
---

A package that was compiled to CommonJS puts its default export at `module.exports.default` and marks itself with `__esModule`. webpack, and so ember-auto-import, reads that mark and gives you the default export.

Node does not, and gives you all of `module.exports`. Vite does the same as Node when the importing file is in a package with `"type": "module"`. So the import can break on the day that you add this line to `package.json`.
