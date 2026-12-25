---
title: "`tests/helpers/index.ts` imports a type like a value"
stage: types
messages:
  - text: "'SetupTestOptions' is a type and must be imported using a type-only import when 'verbatimModuleSyntax' is enabled."
    package: "typescript"
    note: "TypeScript shows `error TS1484: ` before it. In a new app from ember-cli 5.4.0."
fixes:
  - kind: change-code
    steps: |
      In `tests/helpers/index.ts`:

      ```diff
      -  SetupTestOptions,
      +  type SetupTestOptions,
       } from "ember-qunit";
      ```

      For the same message with another name, do the same there.
links:
  - title: "ember-cli/ember-cli issue 10401"
    url: https://github.com/ember-cli/ember-cli/issues/10401
---

With `verbatimModuleSyntax`, TypeScript keeps every import that is not marked as a type. ember-cli 5.4.1 generates the right import, but it does not change the file in an app that you already have.
