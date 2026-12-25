---
title: "Vite's `optimizeDeps` settings and Embroider's do not fit together"
stage: build
messages:
  - text: "Could not automatically configure the Ember plugin for optimizeDeps"
    package: "@embroider/vite"
    versions: ">=1.2.0 <1.7.0"
  - text: "Could not automatically configure the Ember plugin for optimizeDeps. optimizeDeps.rolldownOptions.plugins must be an array."
    package: "@embroider/vite"
    versions: ">=1.7.0"
fixes:
  - kind: change-config
    steps: |
      Remove `optimizeDeps.rolldownOptions` or `optimizeDeps.esbuildOptions` from `vite.config.mjs`. `ember()` sets them. If you need your own plugins there, write `plugins` as an array.
reproductions:
  - packages:
      ember-cli: "7.5.0"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D @embroider/vite@1.8.6
    files:
      vite.config.mjs: |
        import { defineConfig } from 'vite';
        import { extensions, classicEmberSupport, ember } from '@embroider/vite';
        import { babel } from '@rollup/plugin-babel';

        export default defineConfig({
          optimizeDeps: { rolldownOptions: { plugins: {} } },
          plugins: [
            classicEmberSupport(),
            ember(),
            babel({ babelHelpers: 'runtime', extensions }),
          ],
        });
    run: pnpm build
---

Vite prepares dependencies in a separate step before the page loads, and Ember addons need Ember's plugin in that step too.
