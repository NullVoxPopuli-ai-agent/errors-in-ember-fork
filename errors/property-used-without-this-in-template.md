---
title: "A template uses a property without `this.`"
stage: runtime
messages:
  - text: "The `${name}.${path}` property path was used in a template for the `${moduleName}` component without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}.${path}}}"
    package: "ember-source"
    versions: ">=3.25.0 <3.27.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}.${path}` property path was used in a template for the `${moduleName}` component without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}}}"
    package: "ember-source"
    versions: ">=3.25.0 <3.27.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}` property path was used in a template for the `${moduleName}` component without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}.${path}}}"
    package: "ember-source"
    versions: ">=3.25.0 <3.27.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}` property path was used in a template for the `${moduleName}` component without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}}}"
    package: "ember-source"
    versions: ">=3.25.0 <3.27.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}` property was used in the template for the `${moduleName}` component without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}}}"
    package: "ember-source"
    versions: ">=3.25.0 <3.27.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}` property was used in a template for the `${moduleName}` component without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}}}"
    package: "ember-source"
    versions: ">=3.25.0 <3.27.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}.${path}` property path was used in the `${moduleName}` template without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}.${path}}}"
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}.${path}` property path was used in the `${moduleName}` template without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}}}"
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}` property path was used in the `${moduleName}` template without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}.${path}}}"
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}` property path was used in the `${moduleName}` template without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}}}"
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
  - text: "The `${name}` property was used in the `${moduleName}` template without using `this`. This fallback behavior has been deprecated, all properties must be looked up on `this` when used in the template: {{this.${name}}}"
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `this-property-fallback`."
fixes:
  - kind: change-code
    steps: |
      Write `this.` before properties of the class, and `@` before arguments.

      ```diff
      -<h1>{{title}}</h1>
      +<h1>{{this.title}}</h1>
      ```

      This codemod changes a whole app. Run it on the tests too, because templates in `hbs` strings only fail when they run.

      ```bash
      npx ember-no-implicit-this-codemod app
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
        {{name}}
      app/controllers/application.js: |
        import Controller from '@ember/controller';

        export default class ApplicationController extends Controller {
          name = 'Ada';
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - attempted-to-resolve-nothing-was-found
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/this-property-fallback
---

`{{title}}` used to fall back to `{{this.title}}` when no helper had that name. ember-source 3.26 deprecated the fallback, and 4.0 removed it.
