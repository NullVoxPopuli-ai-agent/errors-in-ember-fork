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
---

`ember-cli-htmlbars` compiles `hbs` tags by itself since version 4.
