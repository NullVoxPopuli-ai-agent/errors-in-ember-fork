---
title: "ember-data has no `fetch` in FastBoot"
stage: runtime
messages:
  - text: "Unable to create a compatible 'fetch' for FastBoot with node-fetch"
    package: "ember-data"
    versions: ">=4.12.0"
fixes:
  - kind: change-config
    steps: |
      Install `node-fetch` 2, and allow it in `package.json`:

      ```json
      "fastbootDependencies": ["node-fetch"]
      ```
  - kind: change-config
    when: "You use Node 18 or newer"
    steps: |
      Give FastBoot the `fetch` of Node in `config/fastboot.js`:

      ```js
      module.exports = function () {
        return {
          buildSandboxGlobals(defaultGlobals) {
            return { ...defaultGlobals, fetch, AbortController };
          },
        };
      };
      ```
related:
  - prember-page-failed
  - fastboot-module-not-allowed
---

Without a global `fetch`, ember-data loads `node-fetch` through FastBoot. The error means that the package is not installed or not allowed. Removing `ember-fetch` can cause it, because that addon provided a `fetch`.

The text and its versions come from the code of ember-data and from a CI log. There are no reproduction steps yet.
