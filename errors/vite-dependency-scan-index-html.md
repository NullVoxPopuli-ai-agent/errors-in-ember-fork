---
title: "Vite 7.0 can't find `index.html` when it scans dependencies"
stage: build
messages:
  - text: 'Failed to run dependency scan. Skipping dependency pre-bundling. Error: failed to resolve rollupOptions.input value: "index.html".'
    package: "vite"
    note: "A warning. Reported with Vite 7.0.0, after an update from 6."
fixes:
  - kind: upgrade-addon
    package: "vite"
    version: "^7.1.0"
affects:
  - packages:
      "vite": "<7.1.0"
related:
  - embroider-vite-prebuild-failed
  - embroider-vite-optimize-deps
links:
  - title: "embroider-build/embroider issue 2512"
    url: https://github.com/embroider-build/embroider/issues/2512
---

The person who reported this could no longer see it with Vite 7.1.0. Until then, Vite prepares dependencies when the page first asks for them, so the first load is slower.
