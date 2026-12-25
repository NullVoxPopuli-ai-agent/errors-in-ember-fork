---
title: "The `Comparable` mixin was removed"
stage: runtime
messages:
  - text: "The API deprecated by deprecate-comparable-mixin was removed in ember-source 7.5.0. The message was: The `Comparable` mixin is deprecated. Implement a `compare` method directly on your class instead.. Please see https://deprecations.emberjs.com/id/deprecate-comparable-mixin for more details."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "An error."
  - text: "The `Comparable` mixin is deprecated. Implement a `compare` method directly on your class instead."
    package: "ember-source"
    versions: ">=7.3.0 <7.5.0"
    note: "A deprecation warning, with the id `deprecate-comparable-mixin`."
fixes:
  - kind: change-code
    steps: |
      Write a `compare` method on the class, and drop the mixin.

      ```js
      class Rectangle {
        compare(other) {
          return Math.sign(this.area - other.area);
        }
      }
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
        import Comparable from "@ember/-internals/runtime/lib/mixins/comparable";
        import EmberObject from "@ember/object";

        const Version = EmberObject.extend(Comparable, {
          compare: (a, b) => a.major - b.major,
        });

        Version.create({ major: 1 });

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-comparable-mixin
---

`Comparable` was a private mixin whose only job was to say that an object has a `compare` method. ember-source 7.5 removed it.
