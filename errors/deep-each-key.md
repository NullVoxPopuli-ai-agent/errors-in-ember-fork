---
title: "A dependent key goes deeper than one level below `@each`"
stage: runtime
messages:
  - text: 'Dependent keys containing @each only work one level deep. You used the key "${property}" which is invalid. Please create an intermediary computed property.'
    package: "ember-source"
    versions: ">=2.11.0 <4.0.0"
    note: "A warning."
  - text: 'Dependent keys containing @each only work one level deep. You used the key "${property}" which is invalid. Please create an intermediary computed property or switch to using tracked properties.'
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When using @each to observe the array ${content}, the array must return an object"
    package: "ember-source"
    versions: ">=2.11.0 <2.16.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When using @each to observe the array `${content}`, the array must return an object"
    package: "ember-source"
    versions: ">=2.16.0 <3.16.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When using @each to observe the array `${current}`, the items in the array must be objects"
    package: "ember-source"
    versions: ">=3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "When using @each, you can only chain one property level deep"
    package: "ember-source"
    versions: ">=3.11.0 <3.13.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      ${le}the @each. That is, `${path}` is allowed but `${path}` (which is what you passed) is not.

      This was never supported. Currently, the extra segments are silently ignored, i.e. `${path}` behaves exactly the same as `${path}`. In the future, this will throw an error.

      If the current behavior is acceptable for your use case, please remove the extraneous segments by changing your key to `${path}`. Otherwise, please create an intermediary computed property or switch to using tracked properties.
    package: "ember-source"
    versions: ">=3.13.0 <3.14.0 || >=3.16.10 <4.0.0"
    note: "A deprecation warning, with the id `ember-metal.computed-deep-each`."
  - text: |-
      ${le}${path}` (which is what you passed) is not.

      This was never supported. Currently, the extra segments are silently ignored, i.e. `${path}` behaves exactly the same as `${path}`. In the future, this will throw an error.

      If the current behavior is acceptable for your use case, please remove the extraneous segments by changing your key to `${path}`. Otherwise, please create an intermediary computed property or switch to using tracked properties.
    package: "ember-source"
    versions: ">=3.14.0 <3.16.10"
    note: "A deprecation warning, with the id `ember-metal.computed-deep-each`."
fixes:
  - kind: change-code
    steps: |
      Use tracked properties and a getter. Then no key is needed.

      ```diff
      -@computed("orders.@each.customer.name")
       get names() {
         return this.orders.map((order) => order.customer.name);
       }
      ```

      If the class has to stay classic, add a computed property on the item, and depend on that: `orders.@each.customerName`.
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
        import EmberObject, { computed } from "@ember/object";

        export const Cart = EmberObject.extend({
          total: computed("orders.@each.item.price", function () {
            return 0;
          }),
        });

        Cart.create({ orders: [] }).total;

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`@each` watches one property of each item. A key such as `orders.@each.customer.name` never updated the way that it reads.
