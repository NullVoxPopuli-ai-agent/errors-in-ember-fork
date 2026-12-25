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
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-component-send-action
---

`sendAction` took the name of an action and looked for it in the parent. ember-source 3.4 deprecated it, and 4.0 removed it.
