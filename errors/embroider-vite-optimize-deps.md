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
---

Vite prepares dependencies in a separate step before the page loads, and Ember addons need Ember's plugin in that step too.
