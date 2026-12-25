---
title: "`Promise` is not the default export of `rsvp`"
stage: runtime
messages:
  - text: "Ember.RSVP is not a constructor"
    package: "ember-source"
fixes:
  - kind: change-code
    steps: |
      Delete the import, and use the `Promise` of the browser.
  - kind: change-code
    when: "You need a function that only RSVP has"
    steps: |
      ```diff
      -import Promise from "rsvp";
      +import { Promise } from "rsvp";
      ```
links:
  - title: "Forum: Ember.RSVP is not a constructor"
    url: https://discuss.emberjs.com/t/18505
---

The default export of `rsvp` is an object with all of its functions.
