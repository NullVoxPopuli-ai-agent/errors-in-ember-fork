---
title: "`{{on}}` got no function"
stage: runtime
messages:
  - text: "You must pass a function as the second argument to the `on` modifier"
    package: "ember-source"
    versions: ">=3.11.0 <3.19.0 || >=5.6.0 <6.4.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You must pass a function as the second argument to the `on` modifier."
    package: "ember-source"
    versions: ">=3.19.0 <5.6.0"
  - text: |-
      You must pass a function as the second argument to the `on` modifier, you passed null. While rendering:

      ${stack}
    package: "ember-source"
    versions: ">=3.19.0 <4.5.0"
  - text: |-
      You must pass a function as the second argument to the `on` modifier, you passed ${value}. While rendering:

      ${stack}
    package: "ember-source"
    versions: ">=3.19.0 <4.5.0"
  - text: |-
      You must pass a function as the second argument to the `on` modifier; you passed null. While rendering:

      ${debugLabel}
    package: "ember-source"
    versions: ">=4.5.0 <5.6.0"
  - text: |-
      You must pass a function as the second argument to the `on` modifier; you passed ${value}. While rendering:

      ${debugLabel}
    package: "ember-source"
    versions: ">=4.5.0 <5.12.0"
  - text: |-
      You must pass a function as the second argument to the `on` modifier; you passed null. While rendering:

      {unlabeled value}
    package: "ember-source"
    versions: ">=6.12.0 <7.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      You must pass a function as the second argument to the `on` modifier; you passed ${userProvidedCallback}. While rendering:

      {unlabeled value}
    package: "ember-source"
    versions: ">=6.12.0 <7.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      You must pass a function as the second argument to the `on` modifier; you passed null. While rendering:

      (unknown) on ${selector}
    package: "ember-source"
    versions: ">=7.0.0"
  - text: |-
      You must pass a function as the second argument to the `on` modifier; you passed ${userProvidedCallback}. While rendering:

      (unknown) on ${selector}
    package: "ember-source"
    versions: ">=7.0.0"
  - text: "You must pass a valid DOM event name as the first argument to the `on` modifier"
    package: "ember-source"
    versions: ">=3.11.0 <6.4.0"
  - text: "You must pass a valid DOM event name as the first argument to the `on` modifier on ${selector}"
    package: "ember-source"
    versions: ">=7.0.0"
  - text: "You can only pass two positional arguments (event name and callback) to the `on` modifier, but you provided ${count}. Consider using the `fn` helper to provide additional arguments to the `on` callback."
    package: "ember-source"
    versions: ">=3.11.0 <7.0.0"
  - text: "You can only pass two positional arguments (event name and callback) to the `on` modifier, but you provided ${count}. Consider using the `fn` helper to provide additional arguments to the `on` callback on ${selector}"
    package: "ember-source"
    versions: ">=7.0.0"
  - text: "You can only `once`, `passive` or `capture` named arguments to the `on` modifier, but you provided ${extra}."
    package: "ember-source"
    versions: ">=5.9.0 <7.0.0"
  - text: "You can only `once`, `passive` or `capture` named arguments to the `on` modifier, but you provided ${extra} on ${selector}"
    package: "ember-source"
    versions: ">=7.0.0"
  - text: |-
      You must pass a function as the `fn` helper's first argument, you passed ${callbackRef}. While rendering:

      ${debugLabel}
    package: "ember-source"
    versions: ">=4.5.0"
fixes:
  - kind: change-code
    steps: |
      Check that the method exists, that its name is spelled the same, and that the template says `this.`. To pass arguments, wrap the method in `fn`.

      ```diff
      -<button {{on "click" this.remove item}}>
      +<button type="button" {{on "click" (fn this.remove item)}}>
      ```

      If the function is an argument that a caller can leave out, check for it first:

      ```hbs
      {{#if @onRemove}}
        <button type="button" {{on "click" @onRemove}}>Remove</button>
      {{/if}}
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
        import { on } from "@ember/modifier";

        <template><button type="button" {{on "click" @onSave}}>Save</button></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`{{on "click" this.save}}` needs a function at the moment it renders. A value of `undefined` usually means a wrong name, or an argument that was not passed.
