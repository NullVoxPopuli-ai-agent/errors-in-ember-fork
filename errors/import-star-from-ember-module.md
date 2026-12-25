---
title: "`import *` from an Ember module does not work"
stage: build
messages:
  - text: "Using `import * as ${local} from '${importPath}'` is not supported."
    package: "babel-plugin-ember-modules-api-polyfill"
    versions: ">=2.3.2"
  - text: "Unexpected non-default import from 'ember'"
    package: "babel-plugin-ember-modules-api-polyfill"
    versions: ">=1.5.0"
fixes:
  - kind: change-code
    steps: |
      Import the names that you use.

      ```diff
      -import * as EmberObject from "@ember/object";
      +import EmberObject, { action, computed } from "@ember/object";
      ```
---

In classic builds, Babel turns each imported name into a property of the global `Ember`. It can't do that for all names at once.
