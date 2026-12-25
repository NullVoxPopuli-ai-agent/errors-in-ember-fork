---
title: "Mixins are deprecated"
stage: runtime
messages:
  - text: "Using mixins is deprecated. Refactor to composition patterns or class decorators."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-mixins`."
  - text: "The `ProxyMixin` mixin is deprecated. Access the underlying object directly instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `ActionHandler` mixin is deprecated. Use the `@action` decorator and direct method calls instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `ContainerProxyMixin` mixin is deprecated. Use the owner API from `@ember/owner` instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `RegistryProxyMixin` mixin is deprecated. Use the owner API from `@ember/owner` instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `ActionSupport` mixin is deprecated. Invoke the corresponding method directly instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `ControllerMixin` mixin is deprecated. Extend `Controller` from `@ember/controller` instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `Enumerable` mixin is deprecated. Use native arrays and array methods instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `MutableEnumerable` mixin is deprecated. Use native arrays and array methods instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
  - text: "The `Observable` mixin is deprecated. Use native classes with tracked properties and native property access instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    when: "The mixin is yours"
    steps: |
      Move the shared code to a plain function, a class that others extend, or a service.

      ```diff
      -export default Mixin.create({
      -  formatPrice(cents) { … },
      -});
      +export function formatPrice(cents) { … }
      ```
  - kind: change-code
    when: "The mixin comes from Ember"
    steps: |
      Drop it. Its methods have native replacements. The guide for each one is linked below.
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
        import Mixin from "@ember/object/mixin";

        const Named = Mixin.create({ name: "Ada" });

        EmberObject.extend(Named).create();

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-mixins
---

A mixin adds methods to a class in a way that editors and TypeScript can't follow. ember-source 7.5 deprecated every mixin, and 8.0 removes them.
