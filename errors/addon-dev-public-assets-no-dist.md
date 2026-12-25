---
title: "`addon.publicAssets()` runs before the `dist` folder exists"
stage: build
messages:
  - text: "ENOENT: no such file or directory, lstat '${path}/dist'"
    package: "@embroider/addon-dev"
    versions: "<8.3.1"
    note: "Rollup shows `(plugin public-assets-bundler)` before it."
fixes:
  - kind: upgrade-addon
    package: "@embroider/addon-dev"
    version: "^8.3.1"
links:
  - title: "embroider-build/embroider issue 2776"
    url: https://github.com/embroider-build/embroider/issues/2776
---

With assets that the build itself makes, the plugin looked for `dist` too early. Since 8.3.1, it waits until Rollup has written all files.
