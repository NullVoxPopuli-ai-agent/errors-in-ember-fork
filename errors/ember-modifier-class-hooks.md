---
title: "A class-based modifier uses hooks from ember-modifier 3"
stage: runtime
messages:
  - text: "ember-modifier: You cannot implement both `modify` and any of the deprecated legacy lifecycle hooks (`didInstall`, `didReceiveArguments`, and `didUpdateArguments`)"
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "ember-modifier (in ${constructorName} at ${stack}): The `didInstall`, `didReceiveArguments`, and `didUpdateArguments` hooks are deprecated. Use the new `modify` hook instead."
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-modifier.use-modify`."
  - text: "ember-modifier (in ${constructorName} at ${stack}): using `this.args` is deprecated. Access positional and named arguments directly in the `modify` hook instead."
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-modifier.no-args-property`."
  - text: "ember-modifier (in ${constructorName} at ${stack}): using `this.element` is deprecated. Access the `element` as an argument in the `modify` hook instead."
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-modifier.no-element-property`."
  - text: "ember-modifier (in ${constructorName} at ${stack}): `willDestroy`, `isDestroyed`, and `isDestroyed` are deprecated. Use the corresponding API from '@ember/destroyable' instead."
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-modifier.use-destroyables`."
  - text: "Modifier.isDestroying is deprecated"
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-modifier.use-destroyables`."
  - text: "Modifier.isDestroyed is deprecated"
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-modifier.use-destroyables`."
fixes:
  - kind: change-code
    steps: |
      ```js
      import Modifier from "ember-modifier";
      import { registerDestructor } from "@ember/destroyable";

      export default class Tooltip extends Modifier {
        modify(element, [text], { placement }) {
          this.tip?.destroy();
          this.tip = createTip(element, text, placement);
        }

        constructor(owner, args) {
          super(owner, args);
          registerDestructor(this, () => this.tip?.destroy());
        }
      }
      ```
  - kind: pin-dependency
    when: "An addon still uses the old hooks"
    package: "ember-modifier"
    version: "^3.2.7"
    steps: |
      Version 3.2.7 supports both. It stops working with newer versions of Ember, so upgrade the addon when you can.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-modifier: "3.2.7"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.ember-modifier=3.2.7
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <input {{focus}} />
      app/modifiers/focus.js: |
        import Modifier from 'ember-modifier';

        export default class FocusModifier extends Modifier {
          didInstall() {
            this.element.focus();
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

In version 4, a modifier without `modify` does nothing, and gives no error.
