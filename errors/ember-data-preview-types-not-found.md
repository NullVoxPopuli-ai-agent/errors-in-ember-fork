---
title: "TypeScript can't find the preview types of ember-data in a monorepo"
stage: types
messages:
  - text: "Cannot find type definition file for './node_modules/@ember-data/${name}/unstable-preview-types'."
    package: "typescript"
    note: "TypeScript shows `error TS2688: ` before it. The same happens for `ember-data` and `@warp-drive`."
fixes:
  - kind: change-config
    steps: |
      Use package names in `compilerOptions.types` in `tsconfig.json`, not paths:

      ```diff
      -"./node_modules/@ember-data/store/unstable-preview-types",
      +"@ember-data/store/unstable-preview-types",
      ```
  - kind: change-config
    when: "You don't use ember-data"
    steps: |
      Remove the lines about `ember-data`, `@ember-data` and `@warp-drive`. For a new app, use `ember new my-app --no-ember-data` with ember-cli 6.3 or newer.
affects:
  - packages:
      "ember-data": "*"
links:
  - title: "ember-cli/ember-cli issue 10611"
    url: https://github.com/ember-cli/ember-cli/issues/10611
---

npm and yarn 1 put shared dependencies in the root of a monorepo, so the path inside the package does not exist. ember-cli 6.1 generated paths, and 6.3 generates names.
