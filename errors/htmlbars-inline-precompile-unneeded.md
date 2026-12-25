---
title: "`ember-cli-htmlbars-inline-precompile` is no longer needed"
stage: build
messages:
  - text: "${heirarchy} is no longer needed with ember-cli-htmlbars versions 4.0.0 and higher, please remove it from `${root}/package.json`"
    package: "ember-cli-htmlbars"
    versions: ">=4.0.9 <7.0.0"
    note: "A deprecation warning."
fixes:
  - kind: migrate-off-addon
    package: "ember-cli-htmlbars-inline-precompile"
    replacement: "ember-cli-htmlbars"
    steps: |
      Remove the package, and change the import:

      ```diff
      -import hbs from "htmlbars-inline-precompile";
      +import { hbs } from "ember-cli-htmlbars";
      ```

      If an addon brings it in, upgrade the addon.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-cli-htmlbars: "6.3.0"
      ember-cli-htmlbars-inline-precompile: "3.0.2"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.ember-cli-htmlbars=6.3.0
      npm install --legacy-peer-deps
    run: |
      npm install --legacy-peer-deps ember-cli-htmlbars-inline-precompile@3.0.2
      npx ember build --environment=development
---

`ember-cli-htmlbars` compiles `hbs` tags by itself since version 4.
