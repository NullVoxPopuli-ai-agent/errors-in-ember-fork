---
title: "Classic built-in components can't be imported or reopened"
stage: boot
messages:
  - text: "Using Ember.Checkbox or importing from 'Checkbox' has been deprecated, install the `ember-legacy-built-in-components` addon and use `import { Checkbox } from 'ember-legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.27.0 <3.27.5"
    note: "A deprecation warning, with the id `ember.legacy-built-in-components`."
  - text: "Using Ember.Checkbox or importing from 'Checkbox' has been deprecated, install the `@ember/legacy-built-in-components` addon and use `import { Checkbox } from '@ember/legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.27.5 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.import`."
  - text: "Using Ember.TextArea or importing from 'TextArea' has been deprecated, install the `ember-legacy-built-in-components` addon and use `import { TextArea } from 'ember-legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.27.0 <3.27.5"
    note: "A deprecation warning, with the id `ember.legacy-built-in-components`."
  - text: "Using Ember.TextArea or importing from 'TextArea' has been deprecated, install the `@ember/legacy-built-in-components` addon and use `import { TextArea } from '@ember/legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.27.5 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.import`."
  - text: "Using Ember.TextField or importing from 'TextField' has been deprecated, install the `ember-legacy-built-in-components` addon and use `import { TextField } from 'ember-legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.27.0 <3.27.5"
    note: "A deprecation warning, with the id `ember.legacy-built-in-components`."
  - text: "Using Ember.TextField or importing from 'TextField' has been deprecated, install the `@ember/legacy-built-in-components` addon and use `import { TextField } from '@ember/legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.27.5 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.import`."
  - text: "Using Ember.LinkComponent or importing from 'LinkComponent' has been deprecated, install the `ember-legacy-built-in-components` addon and use `import { LinkComponent } from 'ember-legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.27.0 <3.27.5"
    note: "A deprecation warning, with the id `ember.legacy-built-in-components`."
  - text: "Using Ember.LinkComponent or importing from 'LinkComponent' has been deprecated, install the `@ember/legacy-built-in-components` addon and use `import { LinkComponent } from '@ember/legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.27.5 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.import`."
  - text: "Using Ember.${name} or importing from '${path}' has been deprecated, install the `ember-legacy-built-in-components` addon and use `import { ${name} } from 'ember-legacy-built-in-components';` instead"
    package: "ember-source"
    versions: ">=3.24.0 <3.27.0"
    note: "A deprecation warning, with the id `ember.legacy-built-in-components`."
  - text: "Reopening Ember.Checkbox is deprecated. Consider implementing your own wrapper component or create a custom subclass."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.reopen`."
  - text: "Reopening Ember.TextField is deprecated. Consider implementing your own wrapper component or create a custom subclass."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.reopen`."
  - text: "Reopening Ember.TextArea is deprecated. Consider implementing your own wrapper component or create a custom subclass."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.reopen`."
  - text: "Reopening Ember.LinkComponent is deprecated. Consider implementing your own wrapper component or create a custom subclass."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.reopen`."
  - text: "Reopening Ember.TargetActionSupport is deprecated."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.reopen`."
  - text: "Reopening Ember.TextSupport is deprecated."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.built-in-components.reopen`."
  - text: "Could not find module `@ember/component/text-field` imported from `${module}`"
    package: "loader.js"
    note: "The same happens with `@ember/component/checkbox`, `@ember/component/text-area` and `@ember/routing/link-component`."
fixes:
  - kind: change-code
    when: "You can change the component"
    steps: |
      Write your own component around the element, and stop extending the built-in one.

      ```gjs
      <template>
        <input type="text" class="field" value={{@value}} ...attributes />
      </template>
      ```
  - kind: install-polyfill
    when: "You extend them in many places"
    package: "@ember/legacy-built-in-components"
    url: "https://github.com/emberjs/ember-legacy-built-in-components"
    steps: |
      The addon has the classic `Checkbox`, `TextField`, `TextArea` and `LinkComponent`. Import them from `@ember/legacy-built-in-components`. It reaches into private modules of Ember, so treat it as a step and not as the end.
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import TextField from '@ember/component/text-field';

        export function initialize() {
          return TextField.create();
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-built-in-components-import"
    url: https://deprecations.emberjs.com/id/ember-built-in-components-import
  - title: "Deprecation guide: ember-built-in-components-reopen"
    url: https://deprecations.emberjs.com/id/ember-built-in-components-reopen
---

`<Input>`, `<Textarea>` and `<LinkTo>` used to be classic components that an app could extend or `reopen`. ember-source 4.0 rewrote them and removed the classes.
