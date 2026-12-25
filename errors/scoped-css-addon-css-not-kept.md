---
title: "A v2 addon with ember-scoped-css does not keep its CSS files"
stage: build
messages:
  - text: "Expression expected (Note that you need plugins to import files that are not JavaScript)"
    package: "rollup"
    note: "A `RollupError` that starts with the path of a `.css` file."
fixes:
  - kind: change-config
    steps: |
      Let the addon keep all CSS files, after the plugin of ember-scoped-css:

      ```diff
      -addon.keepAssets(["**/styles/*.css"]),
      +addon.keepAssets(["**/*.css"]),
      ```
affects:
  - packages:
      ember-scoped-css: ">=1.0.0"
      "@embroider/addon-dev": "*"
reproductions:
  - packages:
      ember-scoped-css: "3.5.4"
      "@embroider/addon-blueprint": "4.1.2"
    project: |
      pnpm dlx ember-cli@7.5.0 addon my-addon -b @embroider/addon-blueprint@4.1.2 --pnpm --skip-git --typescript
      cd my-addon/my-addon
      pnpm add -D ember-scoped-css@3.5.4
    files:
      src/components/card.gts: |
        <template>
          <p class="hi">Hello</p>

          <style scoped>
            .hi {
              color: red;
            }
          </style>
        </template>
      babel.config.mjs: |
        import { scopedCSS } from 'ember-scoped-css/babel';

        export default {
          plugins: [
            scopedCSS(),
            ['@babel/plugin-transform-typescript', { allExtensions: true, onlyRemoveTypeImports: true, allowDeclareFields: true }],
            ['babel-plugin-ember-template-compilation', { targetFormat: 'hbs', transforms: [scopedCSS.template({})] }],
            ['module:decorator-transforms', { runtime: { import: 'decorator-transforms/runtime' } }],
          ],
        };
      rollup.config.mjs: |
        import { babel } from '@rollup/plugin-babel';
        import { Addon } from '@embroider/addon-dev/rollup';
        import { scopedCSS } from 'ember-scoped-css/rollup';

        const addon = new Addon({ srcDir: 'src', destDir: 'dist' });

        export default {
          output: addon.output(),
          plugins: [
            addon.publicEntrypoints(['components/**/*.js', 'index.js']),
            addon.dependencies(),
            scopedCSS(),
            babel({ extensions: ['.js', '.gjs', '.ts', '.gts'], babelHelpers: 'bundled' }),
            addon.gjs(),
            addon.keepAssets(['**/styles/*.css']),
            addon.clean(),
          ],
        };
    run: |
      rm babel.config.json
      pnpm rollup --config
related:
  - scoped-css-config-from-another-version
---

The README of ember-scoped-css 0.x said to limit `keepAssets` to a `styles` folder, because the plugin wrote the CSS files itself. Since version 2 the components import their CSS, and `keepAssets` has to put it in `dist`. Without it, Rollup reads the CSS as JavaScript.
