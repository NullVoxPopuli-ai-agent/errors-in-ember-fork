---
title: "`import { service }` fails on ember-source older than 4.1"
stage: runtime
messages:
  - text: "TypeError: n is not a function"
    package: ember-source
    note: "Reproduced with ember-source 3.28.12. The stack trace has `_applyDecoratedDescriptor`. The message is short because Babel names the decorator `n`, so look at the class that the trace points at."
fixes:
  - kind: change-code
    steps: |
      Import `inject` under the new name:

      ```js
      import { inject as service } from "@ember/service";
      ```
related:
  - importing-inject-from-ember-service
---

`@ember/service` exports `service` since ember-source 4.1. Before that, the import is `undefined`, and `@service` calls it as a decorator. Code from newer documentation often has the new import.
