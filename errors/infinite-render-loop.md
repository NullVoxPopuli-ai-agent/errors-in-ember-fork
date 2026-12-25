---
title: "Rendering never settles"
stage: runtime
messages:
  - text: "infinite rendering invalidation detected"
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Look for code that sets state while the page renders: `didRender`, `didReceiveAttrs`, a modifier, or an observer. Compute the value in a getter instead.

      If a modifier measures the element and stores the size, only store it when it changed.

      ```js
      if (this.width !== width) this.width = width;
      ```
related:
  - update-after-use-in-same-computation
---

Each render changed something that needed another render. Ember stops after 10 tries, so that the tab does not hang.
