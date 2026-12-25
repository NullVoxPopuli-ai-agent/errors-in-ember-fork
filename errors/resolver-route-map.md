---
title: "An engine's route map is not a function"
stage: boot
messages:
  - text: "The route map for ${engineName} should be wrapped by 'buildRoutes' before exporting."
    package: "ember-resolver"
    versions: ">=2.1.0 <13.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The route map for ${engineName} should be a function."
    package: "ember-resolver"
    versions: ">=13.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      ```js
      // addon/routes.js in the engine
      import buildRoutes from "ember-engines/routes";

      export default buildRoutes(function () {
        this.route("settings");
      });
      ```

      From ember-resolver 13.3 on, a plain function works too.
---

The router reads the routes of an engine from its `routes.js`.
