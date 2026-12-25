---
title: "`@embroider/macros` 1.19.0 does not work with Node versions older than 16"
stage: build
messages:
  - text: "Cannot find module 'node:url'"
    package: "@embroider/macros"
    versions: "1.19.0"
    note: "The console shows `[BABEL]: ` before it."
fixes:
  - kind: pin-dependency
    package: "@embroider/macros"
    version: "^1.19.1"
    steps: |
      An addon can bring this version without a change in your `package.json`, because the lockfile of an old project may be missing or new.
  - kind: change-config
    when: "You can update Node"
    steps: |
      Move to Node 20 or newer. Embroider tests only with those versions.
related:
  - node-version-incompatible
  - cli-node-version
links:
  - title: "embroider-build/embroider issue 2570"
    url: https://github.com/embroider-build/embroider/issues/2570
---

Old Node versions do not know the `node:` prefix in `require`. Version 1.19.0 used it, and 1.19.1 stopped.
