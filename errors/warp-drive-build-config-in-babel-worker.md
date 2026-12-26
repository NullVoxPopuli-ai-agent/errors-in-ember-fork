---
title: "WarpDrive reads the wrong `package.json` when Babel runs in parallel"
stage: build
messages:
  - text: "ENOENT: no such file or directory, open '../package.json'"
    package: "@warp-drive/build-config"
    versions: "<5.9.0"
    note: "The stack names `@warp-drive/build-config` and `[worker eval]`."
fixes:
  - kind: realign-dependencies
    packages:
      "@rolldown/plugin-babel": ">=0.3.2"
    steps: |
      Update `@rolldown/plugin-babel`. It comes with `@nullvoxpopuli/ember-vite`, so run `pnpm update --recursive --depth Infinity @rolldown/plugin-babel`, or add an override.
  - kind: realign-dependencies
    packages:
      "@warp-drive/build-config": "^5.9.0"
    steps: |
      Or update WarpDrive. All `@warp-drive/*` packages need the same version.
  - kind: change-config
    when: "You can't update"
    steps: |
      ```js
      // vite.config.mjs
      ember({ babel: { parallel: false } })
      ```
conflicts:
  - packages:
      "@warp-drive/build-config": "<5.9.0"
      "@rolldown/plugin-babel": ">=0.3.0 <0.3.2"
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@warp-drive/build-config": "5.8.2"
      "@rolldown/plugin-babel": "0.3.1"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 @warp-drive/build-config@5.8.2
      printf 'overrides:\n  "@rolldown/plugin-babel": 0.3.1\n' >> pnpm-workspace.yaml
      pnpm install --no-frozen-lockfile
      sed -i '1i import "@warp-drive/build-config";' babel.config.js
    run: pnpm vite build
related:
  - warp-drive-build-config-missing
---

`@rolldown/plugin-babel` can run Babel in worker threads, and `@nullvoxpopuli/ember-vite` turns that on. Before 0.3.2, those workers had a global `__dirname` with the value `.`. `@warp-drive/build-config` below 5.9 uses `__dirname` when it exists, so it looked for its `package.json` in the wrong folder.
