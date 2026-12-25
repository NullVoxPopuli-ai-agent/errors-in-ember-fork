---
title: "`ember-tsc` does not start with TypeScript 7"
stage: types
messages:
  - text: 'Error [ERR_PACKAGE_PATH_NOT_EXPORTED]: Package subpath ''./lib/tsc'' is not defined by "exports" in ${path}/node_modules/typescript/package.json'
    package: "@glint/ember-tsc"
    note: "Seen in 1.15.0 with TypeScript 7.1.2."
fixes:
  - kind: realign-dependencies
    when: "You want to keep `ember-tsc`"
    packages:
      typescript: "^6.0.3"
  - kind: change-config
    when: "You want TypeScript 7"
    steps: |
      Install `ember-content-mapper`, and let `tsc` read `.gjs` and `.gts` files with it. New `ember.nvp` apps are set up like this.

      ```json
      {
        "extends": "@ember/app-tsconfig",
        "contentMappers": [{ "package": "ember-content-mapper", "extensions": [".gts", ".gjs"] }]
      }
      ```

      Then run `tsc --noEmit --runExternalCode` in place of `ember-tsc --noEmit`.
reproductions:
  - packages:
      "@glint/ember-tsc": "1.15.0"
      typescript: "7.1.2"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --layers typescript --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add -D @glint/ember-tsc@1.15.0 typescript@7.1.2
    run: pnpm ember-tsc --noEmit
related:
  - glint-interpolation-in-template
---

`ember-tsc` loads the file `lib/tsc` from the `typescript` package. TypeScript 7 does not export that file. It can also arrive without being asked for, when a package manager picks the newest version for a missing peer dependency.
