---
title: "`@embroider/addon-shim` 1.10.1 was published without its code"
stage: build
messages:
  - text: 'Cannot find module ''${path}/node_modules/@embroider/addon-shim/dist/index.js''. Please verify that the package.json has a valid "main" entry'
    package: "@embroider/addon-shim"
    versions: "1.10.1"
fixes:
  - kind: pin-dependency
    package: "@embroider/addon-shim"
    version: "^1.10.2"
links:
  - title: "embroider-build/embroider issue 2609"
    url: https://github.com/embroider-build/embroider/issues/2609
---

The package on npm has no `dist` folder, but its `package.json` points there. Most v2 addons depend on it, so any of them can bring this version.
