---
title: "Code set a computed property that has no setter"
stage: runtime
messages:
  - text: "The ${object}#${keyName} computed property was just overriden. This removes the computed property and replaces it with a plain value, and has been deprecated. If you want this behavior, consider defining a setter which does it manually."
    package: "ember-source"
    versions: ">=3.9.0 <3.17.0"
    note: "A deprecation warning, with the id `computed-property.override`."
  - text: "The ${object}#${keyName} computed property was just overridden. This removes the computed property and replaces it with a plain value, and has been deprecated. If you want this behavior, consider defining a setter which does it manually."
    package: "ember-source"
    versions: ">=3.17.0 <4.0.0"
    note: "A deprecation warning, with the id `computed-property.override`."
  - text: "Cannot override the computed property `${keyName}` on ${object}."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot set read-only property '${keyName}' on object: ${object}"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: 'Cannot set read-only property "${keyName}" on object: ${object}'
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Give the computed property a setter, or store the value that callers can change in its own field.

      ```js
      @tracked _title;

      get title() {
        return this._title ?? this.args.title;
      }

      set title(value) {
        this._title = value;
      }
      ```
reproductions:
  - title: "Cannot override the computed property `${keyName}` on ${object}."
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import EmberObject, { computed, set } from "@ember/object";

        class Person extends EmberObject {
          @computed("first")
          get name() {
            return this.first;
          }
        }

        set(Person.create({ first: "Ada" }), "name", "Grace");

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: "The ${object}#${keyName} computed property was just overridden. This removes the computed…"
    packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import EmberObject, { computed } from '@ember/object';

        export function initialize() {
          EmberObject.extend({ name: computed(() => 'Ada') })
            .create()
            .set('name', 'Grace');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/computed-property-override
---

Setting a computed property without a setter used to replace it with a plain value, and it stopped updating. ember-source 3.9 deprecated that, and 4.0 throws. A property made with `readOnly()` always threw.
