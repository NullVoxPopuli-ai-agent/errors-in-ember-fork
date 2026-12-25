---
title: "A getter, method, field or argument is named `actions`"
stage: runtime
messages:
  - text: "[BUG] Somehow the target doesn't have actions!"
    package: ember-source
    versions: ">=4.6.0"
    note: "In development builds only. A class has `@action` and a getter named `actions` that returned `undefined`. The console shows `Assertion Failed: ` before it. It is not a bug in Ember."
  - text: "Cannot set properties of undefined (setting '${method}')"
    package: ember-source
    versions: "<4.6.0"
    note: "The same case. `method` is the name of the method with `@action`. Reproduced with 3.28.12."
  - text: "Cannot set property actions of ${object} which has only a getter"
    package: ember-source
    note: "A parent class has a getter named `actions`, and a child class uses `@action`."
  - text: "this.actions is not a function"
    package: ember-source
    note: "A parent class has a method named `actions`, and a child class uses `@action`. The error only appears when something calls the method."
  - text: "Cannot read properties of undefined (reading '${property}')"
    package: ember-source
    note: "The getter reads something like `this.args.items`. The stack trace has `setupAction`, and the component was not created yet."
  - text: "`actions` must be provided at extend time, not at create time, when Ember.ActionHandler is used (i.e. views, controllers & routes)."
    package: ember-source
    note: "A classic component got an argument named `@actions`. An assertion, in development builds only."
  - text: "You passed in `${value}` as the value for `actions` but `actions` cannot be an Array"
    package: ember-source
    note: "`Component.extend({ actions: [...] })`. An assertion, in development builds only."
  - text: "An action named '${name}' was not found in ${target}"
    package: ember-source
    versions: "<6.0.0"
    note: 'From `(action "${name}")`. The class has its own `actions`, so the action is not in it. Reproduced up to 5.12.'
  - text: "${object} had no action handler for: ${name}"
    package: ember-source
    versions: "<6.0.0"
    note: 'From `{{action "${name}"}}` on a classic component with its own `actions`. Reproduced up to 5.12.'
fixes:
  - kind: change-code
    when: "The class has a getter, method or field named `actions`"
    steps: |
      Give it another name. Change every place that reads it, templates too.

      ```diff
       export default class Menu extends Component {
      -  get actions() {
      +  get menuActions() {
           return this.args.items;
         }

         @action
         save() {}
       }
      ```
  - kind: change-code
    when: "You pass `@actions` to a classic component"
    steps: |
      Give the argument another name, such as `@menuActions`. A Glimmer component can have an argument named `@actions`, because it stays in `this.args`.
  - kind: change-code
    when: "You can't rename it, because other code reads `actions`"
    steps: |
      Remove `@action` from every method of the class and of its child classes, and use arrow functions:

      ```js
      save = () => {
        // ...
      };
      ```
  - kind: change-code
    when: "A native class has `actions = { ... }`, and its parent has an `actions` hash"
    steps: |
      Use a method with `@action` for each action. The field replaces the hash of the parent, and does not merge with it as `.extend({ actions: { ... } })` does.
related:
  - emberobject-create-misuse
  - action-did-not-exist
  - action-decorator-misuse
  - template-action-removed
---

Ember keeps the actions of a class in a property named `actions`, on every class. `@action` still does this in ember-source 7.5: it reads `actions` from the prototype while the class is being defined, and adds the method to what it finds. This happens in Glimmer components as well.

Some clashes give no error:

- A getter that returns a shared object gets the methods added to that object. `Object.keys(this.actions)` then lists `save` too, for every user of the object.
- A method named `actions` gets the methods as properties, and keeps working.
- With `.extend()`, a method named `actions` in a child class is dropped when the parent has an `actions` hash.
- A route whose `actions` is an array or a getter ignores `send("save")`.
