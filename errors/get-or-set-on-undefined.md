---
title: "`get` or `set` was called on something that is undefined"
stage: runtime
messages:
  - text: "Cannot call get with '${keyName}' on an undefined object."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot call set with '${keyName}' on an undefined object."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Property set failed: You passed an empty path"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: 'Property set failed: object in path "${path}" could not be found or was destroyed.'
    package: "ember-source"
    versions: ">=2.11.0 <3.4.0"
  - text: 'Property set failed: object in path "${newPath}" could not be found.'
    package: "ember-source"
    versions: ">=3.4.0"
  - text: "The key provided to get must be a string, you passed ${keyName}"
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The key provided to get must be a string or number, you passed ${keyName}"
    package: "ember-source"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The key provided to set must be a string, you passed ${keyName}"
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The key provided to set must be a string or number, you passed ${keyName}"
    package: "ember-source"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Get must be called with two arguments; an object and a property key"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Set must be called with three or four arguments; an object, a property key, a value and tolerant true/false"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "'this' in paths is not supported"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      The message names the property that was asked for. Find out why its object is not there yet, or allow for it.

      ```diff
      -get(this.args.user, "name")
      +this.args.user?.name
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import { get } from "@ember/object";

        let person;

        get(person, "name");

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Ember's `get` and `set` need an object. Often the object comes from a request that has not finished, or from an argument that was not passed.
