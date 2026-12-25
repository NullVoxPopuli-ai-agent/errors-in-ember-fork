---
title: "`store.find` is deprecated"
stage: runtime
messages:
  - text: "Using store.find is deprecated, use store.findRecord instead. Likely this means you are relying on the implicit store fetching behavior of routes unknowingly."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-store-find`."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -model({ post_id }) { return this.store.find("post", post_id); }
      +model({ post_id }) { return this.store.findRecord("post", post_id); }
      ```

      If you do not call `find` yourself, a route has a `:post_id` segment and no `model` hook. Write the hook.
related:
  - implicit-route-model-removed
---

Classic routes called `store.find` for you when `model` was missing.
