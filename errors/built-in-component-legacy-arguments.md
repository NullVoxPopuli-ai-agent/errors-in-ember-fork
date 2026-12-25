---
title: "`<Input>`, `<Textarea>` or `<LinkTo>` got an argument it no longer takes"
stage: runtime
messages:
  - text: "Passing the `@${name}` argument to <${angle}> is deprecated."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.legacy-arguments`."
  - text: "Passing the `@${argument}` argument to <${angle}> is deprecated. Instead, please pass the attribute directly, i.e. `<${angle} ${attribute}={{...}} />` instead of `<${angle} @${argument}={{...}} />` or `{{${curly} ${argument}=...}}`."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.legacy-attribute-arguments`."
  - text: 'Passing the `@${argument}` argument to <${angle}> is deprecated. This would have overwritten the internal `${argument}` method on the <${angle}> component and prevented it from functioning properly. Instead, please use the {{on}} modifier, i.e. `<${angle} {{on "${event}" ...}} />` instead of `<${angle} @${argument}={{...}} />` or `{{${curly} ${argument}=...}}`.'
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.legacy-attribute-arguments`."
  - text: 'Passing the `@${argument}` argument to <${angle}> is deprecated. Instead, please use the {{on}} modifier, i.e. `<${angle} {{on "${event}" ...}} />` instead of `<${angle} @${argument}={{...}} />` or `{{${curly} ${argument}=...}}`.'
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.legacy-attribute-arguments`."
  - text: "Passing the `@tagName` argument to <LinkTo> is deprecated. Using a <${tagName}> element for navigation is not recommended as it creates issues with assistive technologies. Remove this argument to use the default <a> element. In the rare cases that calls for using a different element, refactor to use the router service inside a custom event handler instead."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.link-to.tag-name`."
  - text: "Passing the `@bubbles` argument to <LinkTo> is deprecated. Use the {{on}} modifier to attach a custom event handler to control event propagation."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.legacy-arguments`."
  - text: "Passing the `@bubbles` argument to <LinkTo> is deprecated. `stopPropagation()` is not automatically called so there is no need to pass this argument when you DO want the event to propagate normally"
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.legacy-arguments`."
  - text: "Passing the `@preventDefault` argument to <LinkTo> is deprecated. `preventDefault()` is called automatically on events that are handled by the <LinkTo> component to prevent the browser from navigating away from the page."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.legacy-arguments`."
  - text: "Passing the `@preventDefault` argument to <LinkTo> is deprecated. `preventDefault()` should always be called on events that are handled by the <LinkTo> component to prevent the browser from navigating away from the page."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.legacy-arguments`."
  - text: "Passing the `@disabledWhen` argument to <LinkTo> is deprecated. Use the `@disabled` argument instead."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.link-to.disabled-when`."
  - text: "Passing the `@href` argument to <LinkTo> is not supported."
    package: "ember-source"
    versions: ">=3.27.5"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Pass HTML attributes without the `@`, and use `{{on}}` for events.

      ```diff
      -<Input @value={{this.name}} @placeholder="Name" @focus-out={{this.save}} />
      +<Input @value={{this.name}} placeholder="Name" {{on "focusout" this.save}} />
      ```

      On `<LinkTo>`, use `@disabled` in place of `@disabledWhen`.
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <Input @id="name" />
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-built-in-components-legacy-arguments"
    url: https://deprecations.emberjs.com/id/ember-built-in-components-legacy-arguments
  - title: "Deprecation guide: ember-built-in-components-legacy-attribute-arguments"
    url: https://deprecations.emberjs.com/id/ember-built-in-components-legacy-attribute-arguments
  - title: "Deprecation guide: ember-link-to-disabled-when"
    url: https://deprecations.emberjs.com/id/ember-link-to-disabled-when
---

The classic versions of these components turned arguments into attributes and event handlers. From ember-source 4.0 on they take only the arguments in their API docs.
