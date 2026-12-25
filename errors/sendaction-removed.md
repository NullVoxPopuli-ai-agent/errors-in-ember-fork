---
title: "`sendAction` and string actions were removed"
stage: runtime
messages:
  - text: 'You called ${object}.sendAction("${action}") but Component#sendAction is deprecated. Please use closure actions instead.'
    package: "ember-source"
    versions: ">=3.4.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-component.send-action`."
  - text: "You called ${object}.sendAction() but Component#sendAction is deprecated. Please use closure actions instead."
    package: "ember-source"
    versions: ">=3.4.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-component.send-action`."
  - text: 'Passing actions to components as strings (like {{input ${eventName}="${actionName}"}}) is deprecated. Please use closure actions instead ({{input ${eventName}=(action "${actionName}")}})'
    package: "ember-source"
    versions: ">=3.4.0 <3.10.0"
    note: "A deprecation warning, with the id `ember-component.send-action`."
  - text: 'Passing actions to components as strings (like `<Input @${eventName}="${actionName}" />`) is deprecated. Please use closure actions instead (`<Input @${eventName}={{action "${actionName}"}} />`).'
    package: "ember-source"
    versions: ">=3.10.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-component.send-action`."
  - text: 'Passing actions to components as strings (like `{{input ${eventName}="${actionName}"}}`) is deprecated. Please use closure actions instead (`{{input ${eventName}=(action "${actionName}")}}`).'
    package: "ember-source"
    versions: ">=3.10.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-component.send-action`."
  - text: 'Passing actions to components as strings (like `<${angle} @${name}="${actionName}" />`) is deprecated. Please use closure actions instead (`<${angle} @${name}={{action "${actionName}"}} />`).'
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-component.send-action`."
  - text: "this.sendAction is not a function"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "The text of the browser."
fixes:
  - kind: change-code
    steps: |
      Pass the function, and call it.

      ```diff
      -<UserForm @onSave="save" />
      +<UserForm @onSave={{this.save}} />
      ```

      ```diff
      -this.sendAction("onSave", user);
      +this.args.onSave?.(user);
      ```
reproductions:
  - title: "this.sendAction is not a function"
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import Component from "@ember/component";

        class Panel extends Component {
          didInsertElement() {
            this.sendAction("save");
          }
        }

        <template><Panel /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: 'You called ${object}.sendAction("${action}") but Component#sendAction is deprecated.…'
    packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <Panel />
      app/components/panel.js: |
        import Component from '@ember/component';

        export default Component.extend({
          didInsertElement() {
            this._super(...arguments);
            this.sendAction('onReady');
          },
        });
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-component-send-action
---

`sendAction` took the name of an action and looked for it in the parent. ember-source 3.4 deprecated it, and 4.0 removed it.
