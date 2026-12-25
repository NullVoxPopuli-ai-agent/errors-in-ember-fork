---
title: "A helper reads an argument at a negative index"
stage: runtime
messages:
  - text: "Cannot destructure property 'tag' of 'ref' as it is undefined."
    package: "ember-source"
    versions: "<7.0.0"
    note: "The text of the browser."
fixes:
  - kind: change-code
    steps: |
      Use `.at(-1)` on a copy of the arguments:

      ```diff
      -const last = positional[-1];
      +const last = [...positional].at(-1);
      ```
  - kind: upgrade-addon
    package: "ember-source"
    version: "^7.0.0"
related:
  - helper-positional-object-keys
links:
  - title: "emberjs/ember.js issue 20912"
    url: https://github.com/emberjs/ember.js/issues/20912
---

The list of positional arguments of a class helper is a `Proxy`. Before 7.0, it took every number as the index of an argument, also `-1`. A normal array gives `undefined`.
