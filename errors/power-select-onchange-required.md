---
title: "An old copy of `ember-power-select` is still in the app"
stage: runtime
messages:
  - text: "{{power-select}} requires an `onchange` function"
    package: "ember-power-select"
    versions: "<3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: upgrade-addon
    when: "You already use `onChange`, or you updated `ember-power-select`"
    package: "ember-power-select-with-create"
    version: ">=0.7.0"
    steps: |
      Run `pnpm why ember-power-select` to find every addon that brings a version before 3, and update it.
  - kind: change-code
    when: "The component has no such argument"
    steps: |
      Pass the function:

      ```hbs
      <PowerSelect @options={{this.users}} @selected={{this.user}} @onChange={{this.select}} as |user|>
        {{user.name}}
      </PowerSelect>
      ```

      Up to version 2, the name is `onchange`.
related:
  - template-attribute-name-not-valid
links:
  - title: "Forum: Ember-power-select not working with 3.20"
    url: https://discuss.emberjs.com/t/18106
---

Version 3 renamed `onchange` to `onChange` and wants angle brackets. When another addon brings version 2, the app can get that one, and it does not know the new name.
