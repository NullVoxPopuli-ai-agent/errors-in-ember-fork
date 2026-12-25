---
title: "A property that the page uses changed without `@tracked`"
stage: runtime
messages:
  - text: 'You attempted to update ${object}.${keyName} to "${value}", but it is being tracked by a tracking context, such as a template, computed property, or observer. In order to make sure the context updates properly, you must invalidate the property when updating it. You can mark the property as `@tracked`, or use `@ember/object#set` to do this.'
    package: "ember-source"
    versions: ">=3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    when: "The property is on your class"
    steps: |
      Add `@tracked`.

      ```diff
      +import { tracked } from "@glimmer/tracking";

       class Counter extends Component {
      -  count = 0;
      +  @tracked count = 0;
       }
      ```
  - kind: change-code
    when: "You can't change the class"
    steps: |
      Set it with `set` from `@ember/object`.

      ```js
      import { set } from "@ember/object";

      set(record, "isOpen", true);
      ```
---

A template or a computed property read the value through `get` or a classic class. A plain assignment does not tell Ember that it changed, so the page would keep the old value.
