---
title: A template uses a component, helper or modifier that Ember can't find
stage: runtime
messages:
  - text: "Attempted to resolve `${name}`, which was expected to be a component, but nothing was found."
    package: ember-source
    versions: ">=3.25.0"
  - text: "Attempted to resolve `${name}`, which was expected to be a helper, but nothing was found."
    package: ember-source
    versions: ">=3.25.0"
  - text: "Attempted to resolve `${name}`, which was expected to be a component or helper, but nothing was found."
    package: ember-source
    versions: ">=3.25.0"
  - text: "Attempted to resolve `${name}`, which was expected to be a modifier, but nothing was found."
    package: ember-source
    versions: ">=3.25.0"
fixes:
  - kind: change-code
    when: The template is an `.hbs` file
    steps: |
      Check the spelling, and check that the file exists in `app/components`, `app/helpers` or `app/modifiers`. If the name comes from an addon, check that the addon is in `package.json`.
  - kind: change-code
    when: You can convert the template
    steps: |
      Move it to a `.gjs` or `.gts` file and import what it uses. A missing import is then a build or lint error, and not a runtime error.

      ```gjs
      import MyButton from "./my-button.gjs";

      <template>
        <MyButton />
      </template>
      ```
  - kind: change-code
    when: The template belongs to an addon, and the app has no `@embroider/compat`
    steps: |
      Add a file to the app for each name, which exports the one of the addon. For ember-cli-notifications, `app/components/ecn-icon-error.js` is:

      ```js
      export { default } from "ember-cli-notifications/components/ecn-icon-error";
      ```

      `ember-addon.app-js` in the `package.json` of the addon lists the files. ember-cli and `@embroider/compat` add them to the app by themselves, and an app from ember.nvp does not. Its `app/app.js` also has to register the folder, with `...import.meta.glob("./components/**/*", { eager: true })`.
---

An `.hbs` template refers to components, helpers and modifiers by name. Ember looks the name up when the template renders, and found nothing under that name.
