---
title: "ember-scoped-css 0.22 uses `require` in a Vite app"
stage: build
messages:
  - text: "${file}: require is not defined"
    package: "ember-scoped-css"
    versions: ">=0.22.0 <0.23.4"
    note: "A `ReferenceError`. The stack trace has `moduleName` in `ember-scoped-css/src/lib/path/utils.js`."
fixes:
  - kind: upgrade-addon
    package: "ember-scoped-css"
    version: "^3.5.4"
    steps: |
      Version 0.23.6 has the same config and also works, if you want to take a smaller step.
affects:
  - packages:
      ember-scoped-css: ">=0.22.0 <0.23.4"
conflicts:
  - packages:
      ember-scoped-css: ">=0.22.0 <0.23.4"
      "@embroider/vite": "*"
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      ember-scoped-css: "0.22.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-scoped-css@0.22.0
    files:
      app/templates/application.gjs: |
        <template>
          <p class="hi">Hello</p>
        </template>
      app/templates/application.css: |
        .hi {
          color: red;
        }
    run: |
      sed -i '1i import * as scopedCSS from "ember-scoped-css/build";' babel.config.mjs
      sed -i 's|transforms: \[|transforms: [scopedCSS.templatePlugin({}), |' babel.config.mjs
      pnpm vite build
related:
  - scoped-css-config-from-another-version
  - require-is-not-defined-ember-cli-build
---

0.22.0 is the first version with a Vite plugin. One of its files is an ES module that still calls `require`, which ES modules do not have. 0.23.4 removed that call.
