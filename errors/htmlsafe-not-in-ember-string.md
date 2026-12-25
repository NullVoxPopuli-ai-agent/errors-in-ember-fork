---
title: "`htmlSafe` and `isHTMLSafe` moved to `@ember/template`"
stage: build
messages:
  - text: "htmlSafe is not implemented in the `@ember/string` package. Please import from `@ember/template` instead."
    package: "@ember/string"
    versions: ">=3.0.1 <4.0.1"
  - text: "isHTMLSafe is not implemented in the `@ember/string` package. Please import from `@ember/template` instead."
    package: "@ember/string"
    versions: ">=3.0.1 <4.0.1"
fixes:
  - kind: change-code
    when: "The import is in your own code"
    steps: |
      ```diff
      -import { htmlSafe, isHTMLSafe } from "@ember/string";
      +import { htmlSafe, isHTMLSafe } from "@ember/template";
      ```
  - kind: change-code
    when: "The import is in an addon"
    steps: |
      Upgrade the addon. If it has no newer release, patch the import with `pnpm patch`, or move off the addon.
related:
  - ember-string-module-missing
---

Both functions mark a string as HTML that is safe to render, which is a template concern. Ember moved them to `@ember/template` and later removed them from `@ember/string`.
