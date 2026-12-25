---
title: "`tracked()` was called with options that it does not know"
stage: runtime
messages:
  - text: "tracked() may only receive an options object containing 'value' or 'initializer', received ${propertyDesc}"
    package: "ember-source"
    versions: ">=3.10.0 <7.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "tracked() may only receive an options object containing 'equals' or 'description' as its second argument, received ${options}"
    package: "ember-source"
    versions: ">=7.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The options object passed to tracked() may only contain a 'value' or 'initializer' property, not both. Received: [${keys}]"
    package: "ember-source"
    versions: ">=3.10.0 <7.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The options object passed to tracked() may only contain a 'value' or an 'initializer' property, not both. Received: [${propertyDesc}]"
    package: "ember-source"
    versions: ">=7.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The 'equals' option passed to tracked must be a function. Received ${equals}"
    package: "ember-source"
    versions: ">=7.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The 'description' option passed to tracked must be a string. Received ${description}"
    package: "ember-source"
    versions: ">=7.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot update a frozen TrackedValue (`${description}`)"
    package: "ember-source"
    versions: ">=7.3.0"
  - text: "Cannot update a frozen TrackedValue"
    package: "ember-source"
    versions: ">=7.3.0"
fixes:
  - kind: change-code
    steps: |
      The second argument of `tracked()` takes `equals` and `description`.

      ```js
      import { tracked } from "@glimmer/tracking";

      const count = tracked(0, { equals: Object.is, description: "count" });
      ```

      After `freeze()`, a value can't change anymore. Make a new one instead.
  - kind: install-polyfill
    when: "You are on ember-source 3.28 to 7.2"
    package: "ember-tracked-as-function-polyfill"
    url: "https://github.com/NullVoxPopuli/ember-tracked-as-function-polyfill"
    steps: |
      `tracked(value)` is built in from 7.3 on. Add `ember-tracked-as-function-polyfill/babel-plugin` to the Babel config of each package that uses it.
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
        import { tracked } from "@glimmer/tracking";
        import EmberObject from "@ember/object";

        export const Person = EmberObject.extend({
          name: tracked({ value: "Ada", initializer: () => "Ada" }),
        });

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

ember-source 7.3 lets you call `tracked()` outside of a class. In older versions the same call fails with the messages of `@tracked`.
