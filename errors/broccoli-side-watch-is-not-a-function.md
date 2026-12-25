---
title: "`@embroider/broccoli-side-watch` 1.0.0 can't be used with `require`"
stage: build
messages:
  - text: "sideWatch is not a function"
    package: "@embroider/broccoli-side-watch"
    versions: "1.0.0"
fixes:
  - kind: upgrade-addon
    package: "@embroider/broccoli-side-watch"
    version: "^1.0.1"
links:
  - title: "embroider-build/embroider issue 2147"
    url: https://github.com/embroider-build/embroider/issues/2147
---

Version 1.0.0 put the function on `exports.default`, so `require()` gave an object. Version 1.0.1 exports the function itself again.
