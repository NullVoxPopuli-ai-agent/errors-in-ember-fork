---
title: "A helper uses `Object.keys` on its positional arguments"
stage: runtime
messages:
  - text: "Object.keys() was called on the positional arguments array for a ${type}, which is not supported. This function is a low-level function that should not need to be called for positional argument arrays. You may be attempting to iterate over the array using for...in instead of for...of."
    package: "ember-source"
    versions: ">=3.22.0"
    note: "Development builds only."
fixes:
  - kind: change-code
    steps: |
      Loop with `for...of`, or copy the arguments into an array first:

      ```diff
       compute(positional) {
      -  return Object.values(positional).join(" ");
      +  return [...positional].join(" ");
       }
      ```
related:
  - helper-positional-negative-index
links:
  - title: "emberjs/ember.js issue 19350"
    url: https://github.com/emberjs/ember.js/issues/19350
---

The arguments are a `Proxy`, so that Ember knows which ones the helper reads. `Object.keys`, `Object.values` and `for...in` do not work on it.
