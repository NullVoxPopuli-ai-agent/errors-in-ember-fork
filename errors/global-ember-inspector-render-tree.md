---
title: "Ember Inspector asked for data that is not recorded"
stage: runtime
messages:
  - text: "Attempted to access the DebugRenderTree, but it did not exist. Is the Ember Inspector open?"
    package: "ember-source"
    versions: ">=3.24.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-config
    steps: |
      Reload the page with the Ember Inspector open, or set `_DEBUG_RENDER_TREE: true` under `EmberENV` in `config/environment.js`.
---

Ember records the component tree only in development, or when the inspector was open at boot.

In a development build, Ember always records the tree, so an app does not normally see this. Production builds leave the check out.
