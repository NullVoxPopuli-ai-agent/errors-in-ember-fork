---
title: "`:global()` reaches the browser because nothing compiles it"
stage: build
messages:
  - text: "[lightningcss minify] 'global' is not recognized as a valid pseudo-class. Did you mean '::global' (pseudo-element) or is this a typo?"
    package: vite
    versions: ">=8.0.0"
    note: "A warning, in production builds."
fixes:
  - kind: change-config
    when: The app uses ember-scoped-css
    steps: |
      Add its plugin to `vite.config.mjs`. The README also shows the plugin for the Babel config.

      ```js
      import { scopedCSS } from "ember-scoped-css/vite";

      export default defineConfig({
        plugins: [scopedCSS() /* … */],
      });
      ```
    url: https://github.com/auditboard/ember-scoped-css
  - kind: migrate-off-addon
    when: The app uses ember-scoped-css-compat
    package: ember-scoped-css-compat
    replacement: ember-scoped-css
    steps: |
      It is a v1 addon for ember-scoped-css before 1.0. Remove it, update `ember-scoped-css` to the latest version, and add the Vite and Babel plugins.
  - kind: change-code
    when: The app has no scoped CSS
    steps: |
      Write the selector without `:global()`.
reproductions:
  - packages:
      vite: "8.4.6"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 vite@8.4.6
    files:
      app/components/alert.css: |
        .alert {
          :global(h1) {
            margin: 0 0 1rem;
          }
        }
      app/templates/application.gjs: |
        import "../components/alert.css";

        <template><p class="alert">Hello</p></template>
    run: pnpm build
links:
  - title: ember-scoped-css
    url: https://github.com/auditboard/ember-scoped-css
---

`:global()` is not CSS. Scoped CSS tools read it and take it out. When it is still there at the end of the build, the tool did not run on that file, for example after a move from ember-cli to Vite.

The build passes, but browsers ignore each rule with `:global()`, and the class names in the file are not scoped either.
