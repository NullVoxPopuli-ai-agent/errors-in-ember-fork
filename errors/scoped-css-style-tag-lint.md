---
title: "ember-template-lint forbids the `<style>` tag of ember-scoped-css"
stage: lint
messages:
  - text: "Use of <style> detected. Do not use forbidden elements."
    package: "ember-template-lint"
    note: "From the rule `no-forbidden-elements`."
fixes:
  - kind: change-config
    steps: |
      Leave `style` out of the forbidden elements:

      ```js
      // .template-lintrc.mjs
      export default {
        extends: "recommended",
        rules: {
          "no-forbidden-elements": ["meta", "html", "script"],
        },
      };
      ```
affects:
  - packages:
      ember-scoped-css: ">=1.0.0"
reproductions:
  - packages:
      ember-scoped-css: "3.5.4"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-scoped-css@3.5.4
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
    run: pnpm ember-template-lint app
related:
  - scoped-css-types
---

A `<style>` in a template applies to the whole page, so the recommended rules forbid it. `<style scoped>` applies to one component only, but the rule does not look at the attribute.
