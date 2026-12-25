---
title: "A class was registered after Ember already used it"
stage: runtime
messages:
  - text: "Cannot re-register: '${fullName}', as it has already been resolved."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Attempting to register an unknown factory: '${fullName}'"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "fullName must be a proper full name"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Expected a proper full name, given '${key}'"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Attempting to inject an unknown injection: '${fullName}'"
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Register the replacement at the start of the test, before `render`, `visit` or any `lookup`.

      ```js
      hooks.beforeEach(function () {
        this.owner.register("service:session", FakeSession);
      });
      ```

      The name has the form `type:name`, such as `service:session`.
---

Once Ember has created a service, everything that uses it holds that object. A later registration could not reach them, so Ember refuses it.
