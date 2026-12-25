---
title: "`AdapterError` is a default export"
stage: runtime
messages:
  - text: "Right-hand side of 'instanceof' is not an object"
    package: "@ember-data/adapter"
    note: "With `error instanceof AdapterError`."
  - text: "Right-hand side of 'instanceof' is not callable"
    package: "@ember-data/adapter"
    note: "The text of Chrome."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -import { AdapterError, NotFoundError } from "@ember-data/adapter/error";
      +import AdapterError, { NotFoundError } from "@ember-data/adapter/error";
      ```
related:
  - ember-data-legacy-imports
links:
  - title: "Forum: Right-hand side of 'instanceof' is not an object"
    url: https://discuss.emberjs.com/t/17266
---

In the old module `ember-data/adapters/errors`, `AdapterError` was a named export. In `@ember-data/adapter/error`, the other errors are named and this one is the default, so the old import gives `undefined`.
