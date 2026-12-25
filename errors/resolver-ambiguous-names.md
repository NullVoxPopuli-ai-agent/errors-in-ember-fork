---
title: "Module names have underscores"
stage: runtime
messages:
  - text: "Ambiguous module names: `${moduleName}` and `${underscoredModuleName}`"
    package: "ember-resolver"
    versions: ">=2.0.0 <3.0.0"
  - text: "Ambiguous module names: '${moduleName}' and '${underscoredModuleName}'"
    package: "ember-resolver"
    versions: ">=3.0.0"
  - text: 'Modules should not contain underscores. Attempted to lookup "${moduleName}" which was not found. Please rename "${partializedModuleName}" to "${moduleName}" instead.'
    package: "ember-resolver"
    versions: ">=2.0.0 <13.0.0"
    note: "A deprecation warning, with the id `ember-resolver.underscored-modules`."
  - text: 'Attempted to lookup "${fullName}" which was not found. In previous versions of ember-resolver, a bug would have caused the module at "${moduleName}" to be returned for this camel case helper name. This has been fixed. Use the dasherized name to resolve the module that would have been returned in previous versions.'
    package: "ember-resolver"
    versions: ">=2.1.1 <13.0.0"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      Rename the file with dashes, and delete the copy with underscores.

      ```sh
      git mv app/services/user_session.js app/services/user-session.js
      ```
---

Ember writes names with dashes. The resolver used to look for underscores too, and version 13 stopped that.
