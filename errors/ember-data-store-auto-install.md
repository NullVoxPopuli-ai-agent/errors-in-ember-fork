---
title: "The app relies on `ember-data` to install the store"
stage: runtime
messages:
  - text: "You are relying on ember-data auto-magically installing the store service. Use `export { default } from 'ember-data/store';` in app/services/store.js instead"
    package: "ember-data"
    versions: ">=5.3.0"
    note: "A deprecation warning, with the id `ember-data:deprecate-legacy-imports`."
fixes:
  - kind: change-code
    steps: |
      Add `app/services/store.js`:

      ```js
      export { default } from "ember-data/store";
      ```
related:
  - ember-data-legacy-imports
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-data-deprecate-legacy-imports
---

The `ember-data` package is going away in favor of smaller packages. Those do not put files into your app.
