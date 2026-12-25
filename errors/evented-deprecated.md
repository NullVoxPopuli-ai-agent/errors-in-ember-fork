---
title: "Ember's event system is deprecated"
stage: runtime
messages:
  - text: "The `Evented` mixin is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "`Evented#on` is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
  - text: "`Evented#one` is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
  - text: "`Evented#trigger` is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
  - text: "`Evented#off` is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
  - text: "`Evented#has` is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
  - text: "The `on()` event decorator is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
  - text: "Importing `addListener` from `@ember/object/events` is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
  - text: "Importing `removeListener` from `@ember/object/events` is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
  - text: "Importing `sendEvent` from `@ember/object/events` is deprecated. Use native JavaScript events or a dedicated event library instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-evented`."
fixes:
  - kind: change-code
    steps: |
      Extend the browser's `EventTarget`, or call a function that was passed in.

      ```diff
      -export default class Player extends EmberObject.extend(Evented) {
      +export default class Player extends EventTarget {
         play() {
      -    this.trigger("started");
      +    this.dispatchEvent(new Event("started"));
         }
       }
      ```

      `player.on("started", fn)` becomes `player.addEventListener("started", fn)`.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecated-evented
---

`Evented` is from before browsers had a public `EventTarget` class. ember-source 7.5 deprecated it, and 8.0 removes it.
