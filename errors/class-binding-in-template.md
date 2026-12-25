---
title: "`classBinding` or `classNameBindings` was passed in a template"
stage: build
messages:
  - text: "Passing the `${key}` property as an argument within templates has been deprecated. Instead, you can pass the class argument and use concatenation to produce the class value dynamically. ${loc}"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `class-binding-and-class-name-bindings-in-templates`."
fixes:
  - kind: change-code
    steps: |
      Build the class with `{{if}}`.

      ```diff
      -<MyButton @classNameBindings="isActive:active" />
      +<MyButton class={{if this.isActive "active"}} />
      ```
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
        {{panel classBinding="this.kind"}}
      app/components/panel.js: |
        import Component from '@ember/component';

        export default Component.extend({});
    run: npx ember serve
    result: Open the page, and look at the terminal.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/class-binding-and-class-name-bindings-in-templates
---

ember-source 3.26 deprecated these arguments, and 4.0 ignores them.
