---
title: "Component templates in `app/templates/components` are no longer found"
stage: runtime
messages:
  - text: "The API deprecated by component-template-resolving was removed in ember-source 6.0.0. The message was: Components with separately resolved templates are deprecated. Migrate to either co-located js/ts + hbs files or to gjs/gts. Tried to lookup 'template:components/${name}'.. Please see https://deprecations.emberjs.com/id/component-template-resolving for more details."
    package: "ember-source"
    versions: ">=6.0.0 <6.5.0"
    note: "An error."
  - text: "Components with separately resolved templates are deprecated. Migrate to either co-located js/ts + hbs files or to gjs/gts. Tried to lookup 'template:components/${name}'."
    package: "ember-source"
    versions: ">=5.10.0 <6.0.0"
    note: "A deprecation warning, with the id `component-template-resolving`."
  - text: "Components with separately resolved templates were removed at Ember 6.0. Migrate to either co-located js/ts + hbs files or to gjs/gts. https://deprecations.emberjs.com/id/component-template-resolving/. Bad template was: ${hbsModule}."
    package: "@embroider/core"
    versions: ">=3.4.20"
fixes:
  - kind: change-code
    when: "The template is in your app"
    steps: |
      Move each template next to its class. This codemod does it:

      ```bash
      npx ember-component-template-colocation-migrator
      ```

      ```text
      app/components/user-card.js
      app/components/user-card.hbs
      ```
  - kind: change-code
    when: "The component sets `layout` or is in an addon"
    steps: |
      Delete the `layout` import and move the template next to the class. For an addon that still does this, upgrade to its v2 release or replace it.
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
        <Panel />
      app/components/panel.js: |
        import Component from '@ember/component';

        export default class Panel extends Component {}
      app/templates/components/panel.hbs: |
        Panel
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/component-template-resolving
---

Ember 3 looked up a component's class and its template separately, and matched them by name. Since Octane the template belongs next to the class, or in the same `.gjs` file. ember-source 6 only supports that.
