---
title: "`lang` on a `<style scoped>` tag works only with Vite"
stage: build
messages:
  - text: '[ember-scoped-css] <style scoped lang="${lang}"> requires Vite. CSS preprocessing via the ''lang'' attribute is only supported in Vite builds.'
    package: "ember-scoped-css"
    versions: ">=2.2.0"
  - text: "[ember-scoped-css] Colocated CSS file with extension '${ext}' requires Vite. CSS preprocessing is only supported in Vite builds."
    package: "ember-scoped-css"
    versions: ">=2.2.0"
  - text: '[ember-scoped-css] <style scoped inline lang="${lang}"> is not supported (preprocessing is async and cannot run at Babel-time). Downgrading to non-inline: the style tag will be removed and injected as a virtual CSS module.'
    package: "ember-scoped-css"
    versions: ">=2.2.0"
    note: "A warning. 3.5.4 also shows it for a tag without `inline`."
fixes:
  - kind: change-code
    when: "The code is in a v2 addon, which Rollup builds"
    steps: |
      Write plain CSS in the addon, and remove `lang`. Browsers know nested rules and custom properties by now.
  - kind: change-code
    when: "It is only the warning, in a Vite app"
    steps: |
      The styles still work. Remove `inline` when the tag has it. You can ignore the warning otherwise.
affects:
  - packages:
      ember-scoped-css: ">=2.2.0"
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

          <style scoped lang="scss">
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
            addon.keepAssets(['**/*.css']),
            addon.clean(),
          ],
        };
    run: |
      rm babel.config.json
      pnpm rollup --config
related:
  - scoped-css-addon-css-not-kept
---

ember-scoped-css does not compile Sass or Less by itself. It asks Vite to do it, and Rollup has nothing like that.

In a Vite app the compiler must be installed too. Vite says `Preprocessor dependency "sass-embedded" not found` when it is not.
