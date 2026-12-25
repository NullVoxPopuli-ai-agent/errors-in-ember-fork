---
title: "`(action)` and `{{action}}` were removed in ember-source 6"
stage: runtime
messages:
  - text: "The API deprecated by template-action was removed in ember-source 6.0.0. The message was: Usage of the `(action)` helper is deprecated. Migrate to native functions and function invocation.. Please see https://deprecations.emberjs.com/id/template-action for more details."
    package: "ember-source"
    versions: ">=6.0.0 <6.5.0"
    note: "An error."
  - text: "Usage of the `(action)` helper is deprecated. Migrate to native functions and function invocation."
    package: "ember-source"
    versions: ">=5.9.0 <6.0.0"
    note: "A deprecation warning, with the id `template-action`."
  - text: "The API deprecated by template-action was removed in ember-source 6.0.0. The message was: Usage of the `{{action}}` modifier is deprecated. Migrate to native functions and function invocation.. Please see https://deprecations.emberjs.com/id/template-action for more details."
    package: "ember-source"
    versions: ">=6.0.0 <6.5.0"
    note: "An error."
  - text: "Usage of the `{{action}}` modifier is deprecated. Migrate to native functions and function invocation."
    package: "ember-source"
    versions: ">=5.9.0 <6.0.0"
    note: "A deprecation warning, with the id `template-action`."
fixes:
  - kind: change-code
    when: "The template is in your app"
    steps: |
      Use `{{on}}` with a method that has the `@action` decorator. Use `fn` to pass arguments.

      ```diff
      -<button {{action "save" @model}}>Save</button>
      +<button type="button" {{on "click" (fn this.save @model)}}>Save</button>
      ```

      `{{action}}` called `preventDefault()` for you and did not pass the event. With `{{on}}`, the event is the last argument, and you call `event.preventDefault()` yourself.
  - kind: change-code
    when: "The template is in an addon"
    steps: |
      Upgrade or replace the addon. Every addon that still uses `action` needs a release from after ember-source 6.
reproductions:
  - packages:
      ember-source: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <button type="button" {{action "save"}}>Save</button>
      app/controllers/application.js: |
        import Controller from '@ember/controller';

        export default class ApplicationController extends Controller {
          actions = { save() {} };
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/template-action
---

`action` looked up a method by its name on whatever `this` was. Passing the function itself does the same thing without the lookup, so ember-source 5.9 deprecated `action`, and 6.0 removed it.
