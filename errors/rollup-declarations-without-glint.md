---
title: "The addon build can't make type declarations"
stage: build
messages:
  - text: "Cannot use addon.declarations() plugin without glint present or an explicit command set as the second parameter. e.g.: addon.declarations('declarations', 'tsc --declaration')"
    package: "@embroider/addon-dev"
    versions: ">=8.3.0"
  - text: "Failed to generate declarations via `${escapedCommand}`"
    package: "@embroider/addon-dev"
    versions: ">=7.1.6"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Run the command from the message by itself to see the type errors. If Glint is missing, install it:

      ```sh
      pnpm add --save-dev @glint/ember-tsc @glint/template
      ```

      An addon without `.gts` files can use `addon.declarations("declarations", "tsc --declaration")`.
---

Plain `tsc` can't read `<template>` tags, so the plugin calls Glint.
