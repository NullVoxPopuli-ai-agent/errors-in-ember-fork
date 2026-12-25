---
title: "A destructor was registered too late"
stage: runtime
messages:
  - text: "Attempted to associate a destroyable child with an object that is already destroying or destroyed"
    package: "ember-source"
    versions: ">=3.20.0"
  - text: "Attempted to register a destructor with an object that is already destroying or destroyed"
    package: "ember-source"
    versions: ">=3.20.0"
  - text: "Attempted to unregister a destructor with an object that is already destroying or destroyed"
    package: "ember-source"
    versions: ">=3.20.0"
  - text: |-
      Some destroyables were not destroyed during this test:
          ${objectsToString}
    package: "ember-source"
    versions: ">=3.20.0"
  - text: "Attempted to assert destroyables destroyed, but you did not start a destroyable test. Did you forget to call `enableDestroyableTracking()`"
    package: "ember-source"
    versions: ">=3.20.0"
  - text: "Attempted to start destroyable testing, but you did not end the previous destroyable test. Did you forget to call `assertDestroyablesDestroyed()`"
    package: "ember-source"
    versions: ">=3.20.0"
fixes:
  - kind: change-code
    steps: |
      Register destructors in the constructor, before any `await`.

      ```js
      constructor(owner, args) {
        super(owner, args);
        const socket = new WebSocket(args.url);
        registerDestructor(this, () => socket.close());
      }
      ```

      If the code has to run after an `await`, check first with `if (isDestroying(this)) return;`. In a test, `await settled()` before the end, so that the code finishes in time.

      In tests, call `enableDestroyableTracking()` before and `assertDestroyablesDestroyed()` after, once each.
related:
  - set-on-destroyed-object
---

After an object starts to go away, nothing can be added to its cleanup.
