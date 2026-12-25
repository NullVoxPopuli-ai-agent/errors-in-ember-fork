---
title: "The console is full of deprecation warnings"
stage: runtime
messages:
  - text: "DEPRECATION: ${message}"
    package: "ember-cli-deprecation-workflow"
    versions: ">=0.1.6"
    note: "A warning."
  - text: "To avoid console overflow, this deprecation will not be logged any more in this run."
    package: "ember-cli-deprecation-workflow"
    versions: ">=2.0.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Turn known warnings off, and fix them one at a time.

      ```js
      // app/deprecation-workflow.js
      import setupDeprecationWorkflow from "ember-cli-deprecation-workflow";

      setupDeprecationWorkflow({
        throwOnUnhandled: true,
        workflow: [{ handler: "silence", matchId: "importing-inject-from-ember-service" }],
      });
      ```

      Run `deprecationWorkflow.flushDeprecations()` in the browser's console to get a list of everything that appeared.
---

A deprecation still works today, and stops working in the version that its `until` names. Search this site for the text or the id of each one.
