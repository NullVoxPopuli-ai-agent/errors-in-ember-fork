---
title: "A function listener was added to a prototype"
stage: runtime
messages:
  - text: "Adding function listeners to prototypes has been deprecated. Convert the listener to a string listener, or add it to the instance instead."
    package: "ember-source"
    versions: ">=3.6.0 <3.11.0"
    note: "A deprecation warning, with the id `events.inherited-function-listeners`."
  - text: "You cannot add function listeners to prototypes. Convert the listener to a string listener, or add it to the instance instead."
    package: "ember-source"
    versions: ">=3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to remove a function listener which did not exist on the instance, which means it was an inherited prototype listener, or you attempted to remove it before it was added. Prototype function listeners have been deprecated, and attempting to remove a non-existent function listener this will error in the future."
    package: "ember-source"
    versions: ">=3.6.0 <3.11.0"
    note: "A deprecation warning, with the id `events.inherited-function-listeners`."
  - text: "You attempted to remove a function listener which did not exist on the instance, which means you may have attempted to remove it before it was added."
    package: "ember-source"
    versions: ">=3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The remove all functionality of removeListener and removeObserver has been deprecated. Remove each listener/observer individually instead."
    package: "ember-source"
    versions: ">=3.6.0 <3.11.0"
    note: "A deprecation warning, with the id `events.remove-all-listeners`."
fixes:
  - kind: change-code
    steps: |
      Pass the name of a method, or add the listener to the instance in `init`.

      ```diff
      -addListener(MyClass.prototype, "saved", function () { … });
      +addListener(MyClass.prototype, "saved", null, "onSaved");
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import EmberObject from "@ember/object";
        import { addListener } from "@ember/object/events";

        class Bus extends EmberObject {}

        addListener(Bus.prototype, "ready", null, () => {});

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: events-inherited-function-listeners"
    url: https://deprecations.emberjs.com/id/events-inherited-function-listeners
  - title: "Deprecation guide: events-remove-all-listeners"
    url: https://deprecations.emberjs.com/id/events-remove-all-listeners
---

A function on a prototype could not be removed from one instance again. ember-source 3.11 stopped supporting it.
