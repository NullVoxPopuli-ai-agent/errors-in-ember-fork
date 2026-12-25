---
title: "A value that is not a component, helper or modifier was used as one"
stage: runtime
messages:
  - text: "Attempted to use a value as either a component or helper, but it did not have a component manager or helper manager associated with it. The value was: ${definition}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'Expected a component definition, but received ${value}. You may have accidentally done <${debugLabel}>, where "${debugLabel}" was a string instead of a curried component definition. You must either use the component definition directly, or use the {{component}} helper to create a curried component definition when invoking dynamically.'
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Expected a dynamic component definition, but received an object or function that did not have a component manager associated with it. The dynamic invocation was `<${debugLabel}>` or `{{${debugLabel}}}`, and the incorrect definition is the value at the path `${debugLabel}`, which was: ${value}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Expected a dynamic modifier definition, but received an object or function that did not have a modifier manager associated with it. The dynamic invocation was `{{${debugLabel}}}`, and the incorrect definition is the value at the path `${debugLabel}`, which was: ${hostDefinition}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Attempted use a dynamic value as a component or helper, but that value did not have an associated component or helper manager. The value was: ${value}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Attempted to load a helper, but there wasn't a helper manager associated with the definition. The definition was: ${definition}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Attempted to load a modifier, but there wasn't a modifier manager associated with the definition. The definition was: ${definition}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Attempted to use a value as a modifier, but it was not an object or function. Modifier definitions must be objects or functions with an associated modifier manager. The value was: ${definition}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Expected a helper definition to be passed as the second parameter to invokeHelper, but no helper manager was found. The definition value that was passed was `${definition}`. Did you use setHelperManager to associate a helper manager with this value?"
    package: "ember-source"
    versions: ">=3.23.0 <6.4.0"
  - text: "Attempted to load a component, but there wasn't a component manager associated with the definition. The definition was: ${definition}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Attempted to use a value as a component, but it was not an object or function. Component definitions must be objects or functions with an associated component manager. The value was: ${definition}"
    package: "ember-source"
    versions: ">=3.25.0"
fixes:
  - kind: change-code
    when: "The value is undefined"
    steps: |
      Check the import. A named import for something that has only a default export gives `undefined` in some build setups.

      ```diff
      -import { UserCard } from "./user-card.gjs";
      +import UserCard from "./user-card.gjs";
      ```
  - kind: change-code
    when: "The value is a string"
    steps: |
      A name only works in an `.hbs` file with `{{component}}`. Import the component and pass it.
  - kind: install-polyfill
    when: "The value is a plain function used as a helper, on ember-source 4.4 or older"
    package: "ember-functions-as-helper-polyfill"
    url: "https://github.com/ember-polyfills/ember-functions-as-helper-polyfill"
    steps: |
      Plain functions work as helpers from 4.5 on. If the function has no name in the message, it may be called without parentheses.
  - kind: install-polyfill
    when: "The value is a plain function used as a modifier"
    package: "ember-functions-as-modifiers-polyfill"
    url: "https://github.com/NullVoxPopuli/ember-functions-as-modifiers-polyfill"
    steps: |
      Or wrap it in `modifier()` from `ember-modifier`.
reproductions:
  - title: "Expected a dynamic component definition, but received an object or function that did not…"
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import Component from "@glimmer/component";

        export default class Application extends Component {
          panel = { name: "Panel" };

          <template><this.panel /></template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: "Attempted to load a component, but there wasn't a component manager associated with the…"
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        const Panel = {};

        <template><Panel /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - variable-shadows-html-element
---

Ember asks every component, helper and modifier for its manager, the object that knows how to run it. A string, `undefined` or a plain object has none.
