---
title: "Code used the DOM while rendering on the server"
stage: runtime
messages:
  - text: "Accessing `this.element` is not allowed in non-interactive environments (such as FastBoot)."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "You tried to append to a selector string (${selector}) in an environment without a DOM"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to append to a non-Element (${selector}) in an environment without a DOM"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "cannot call `matches` in fastboot mode"
    package: "ember-source"
    versions: ">=3.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "EventDispatcher should never be setup in fastboot mode. Please report this as an Ember bug."
    package: "ember-source"
    versions: ">=3.27.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Move the code to a modifier. Modifiers do not run on the server.

      ```gjs
      import { modifier } from "ember-modifier";

      const autofocus = modifier((element) => element.focus());

      <template><input {{autofocus}} /></template>
      ```
---

Server-side rendering has no real page. Hooks such as `init` and `didReceiveAttrs` run there too.
