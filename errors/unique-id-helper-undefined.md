---
title: "`{{unique-id}}` fails with Embroider on Ember older than 5.2"
stage: runtime
messages:
  - text: "Attempted to use a value as a helper, but it was not an object or function. Helper definitions must be objects or functions with an associated helper manager. The value was: ${value}"
    package: "ember-source"
    note: "Here, the value is `undefined`."
fixes:
  - kind: upgrade-addon
    when: "The template uses `{{unique-id}}`, and `@embroider/compat` is 3.4.7 to 3.5.4"
    package: "@embroider/compat"
    version: "^3.5.5"
  - kind: change-code
    when: "It is another helper"
    steps: |
      Check the import of the helper that the stack trace points at. An import of a name that the module does not export also gives `undefined`.
affects:
  - packages:
      "ember-source": "<5.2.0"
related:
  - component-manager-not-found
links:
  - title: "embroider-build/embroider issue 1889"
    url: https://github.com/embroider-build/embroider/issues/1889
---

Those versions of `@embroider/compat` turn `{{unique-id}}` into an import of `uniqueId` from `@ember/helper`. Ember only has that export since 5.2.
