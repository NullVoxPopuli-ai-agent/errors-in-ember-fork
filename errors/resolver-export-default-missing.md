---
title: "The resolver found a module without a default export"
stage: runtime
messages:
  - text: "Expected to find: '${fullName}' within '${normalizedModuleName}' but got 'undefined'. Did you forget to `export default` within '${normalizedModuleName}'?"
    package: "ember-resolver"
    versions: ">=2.0.0 <3.0.0"
  - text: "Expected to find: '${fullName}' within '${normalizedModuleName}' but got 'undefined'. Did you forget to 'export default' within '${normalizedModuleName}'?"
    package: "ember-resolver"
    versions: ">=3.0.0"
  - text: "RequireJSRegistry expects all resolved modules to have a default export."
    package: "ember-resolver"
    versions: ">=4.2.0 <4.2.4"
fixes:
  - kind: change-code
    steps: |
      Add `export default` to the file that the message names.

      ```diff
      -export class CartService extends Service {}
      +export default class CartService extends Service {}
      ```

      If the file is not a route, service, helper or component, move it out of those folders, for example to `app/utils`.
related:
  - invalid-class-or-module-export
---

Ember finds files by name, and takes the default export of each.

A file that has only named exports gives another message in current versions: `Failed to create an instance of 'service:cart'. Most likely an improperly defined class or an invalid module export.`
