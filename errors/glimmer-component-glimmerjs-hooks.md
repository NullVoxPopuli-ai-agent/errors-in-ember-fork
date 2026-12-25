---
title: "A Glimmer component uses a hook that only exists in Glimmer.js or classic components"
stage: runtime
messages:
  - text: "You attempted to define the '${methodName}' method on a Glimmer Component, but that lifecycle hook does not exist in Ember.js applications, it only exists in Glimmer.js apps. You can rename this method, and you can trigger it using a modifier such as {{did-insert}} from '@ember/render-modifiers': https://github.com/emberjs/ember-render-modifiers."
    package: "@glimmer/component"
    versions: ">=1.0.0 <2.0.0"
  - text: "You attempted to access the '${propertyName}' property on a Glimmer Component, but that property does not exist in Ember.js applications, it only exists in Glimmer.js apps. You define a class field with the same name on your component class and it will overwrite this error message, but it will not be used by the framework."
    package: "@glimmer/component"
    versions: ">=1.0.0 <2.0.0"
  - text: "The 'element' property can only be accessed on components that contain a single root element in their template. Try using 'bounds' instead to access the first and last nodes."
    package: "@glimmer/component"
    versions: ">=0.8.0 <2.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Use a modifier for code that needs an element, and `willDestroy` or `registerDestructor` for cleanup.

      ```gjs
      import { modifier } from "ember-modifier";

      const chart = modifier((element, [data]) => {
        const instance = draw(element, data);
        return () => instance.destroy();
      });

      <template><div {{chart @data}}></div></template>
      ```
reproductions:
  - packages:
      ember-source: "4.12.4"
      "@glimmer/component": "1.1.2"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.@glimmer/component=1.1.2
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <Panel />
      app/components/panel.js: |
        import Component from '@glimmer/component';

        export default class Panel extends Component {
          didInsertElement() {}
        }
      app/components/panel.hbs: |
        Panel
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

Components from `@glimmer/component` have no `didInsertElement`, `didUpdate` or `element`. They only have a constructor, `args` and `willDestroy`.
