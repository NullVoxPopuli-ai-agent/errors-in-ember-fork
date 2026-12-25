---
title: "Two Vite builds at the same time break each other"
stage: build
messages:
  - text: "ENOENT: no such file or directory, rename '${tmp}/embroider-vite-jump/${hash}/package.json.tmp' -> '${tmp}/embroider-vite-jump/${hash}/package.json'"
    package: "@embroider/vite"
    versions: ">=1.2.2 <1.3.6"
fixes:
  - kind: upgrade-addon
    package: "@embroider/vite"
    version: "^1.3.6"
  - kind: change-config
    when: "You can't update yet"
    steps: |
      Build the packages one after the other, for example with `pnpm --workspace-concurrency=1 -r build`.
links:
  - title: "embroider-build/embroider issue 2589"
    url: https://github.com/embroider-build/embroider/issues/2589
---

`@embroider/vite` keeps small helper packages in the temporary folder of the computer. All builds share it, and in these versions one build could move a file that another build was about to move.
