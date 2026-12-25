---
title: "`deprecate` is missing its `id` or `until`"
stage: build
messages:
  - text: 'deprecate''s meta information requires an "id" field.'
    package: "babel-plugin-debug-macros"
    versions: ">=0.0.3"
  - text: 'deprecate''s meta information requires an "until" field.'
    package: "babel-plugin-debug-macros"
    versions: ">=0.0.3 <0.3.4"
fixes:
  - kind: change-code
    steps: |
      ```js
      deprecate("Use save() instead of store().", false, {
        id: "my-addon.store-method",
        for: "my-addon",
        since: { available: "2.1.0", enabled: "2.1.0" },
        until: "3.0.0",
      });
      ```
related:
  - deprecate-call-missing-options
---

Tools such as `ember-cli-deprecation-workflow` group and hide warnings by `id`, so it can't be left out.
