---
title: "A name is used without an import, or only its type is imported"
stage: runtime
messages:
  - text: "Component is not defined"
    package: "@babel/plugin-transform-typescript"
    note: "A `ReferenceError` from the browser. For `import type Component`."
  - text: "tracked is not defined"
    package: "@glimmer/tracking"
    note: "A `ReferenceError` from the browser."
  - text: "action is not defined"
    package: "ember-source"
    note: "A `ReferenceError` from the browser."
  - text: "service is not defined"
    package: "ember-source"
    note: "A `ReferenceError` from the browser."
  - text: "hbs is not defined"
    package: "ember-cli-htmlbars"
    note: "A `ReferenceError` from the browser."
fixes:
  - kind: change-code
    steps: |
      Import the name as a value.

      ```diff
      -import type Component from "@glimmer/component";
      +import Component from "@glimmer/component";
      ```

      | Name | Import |
      | --- | --- |
      | `Component` | `import Component from "@glimmer/component";` |
      | `tracked` | `import { tracked } from "@glimmer/tracking";` |
      | `action` | `import { action } from "@ember/object";` |
      | `service` | `import { service } from "@ember/service";` |
      | `hbs` | `import { hbs } from "ember-cli-htmlbars";` |
related:
  - strict-template-value-not-in-scope
---

The build removes `import type`, so the name does not exist when the code runs. The build does not check names in JavaScript, and the page fails when it loads the file. ESLint reports a missing import with `no-undef`, and the type check reports `import type`.
