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
awaiting:
  - release: "FastBoot 7, which renders with a DOM in classic and Vite apps"
    checked: "2026-12-26"
    note: |
      FastBoot 7 uses the global `fetch`, so `node-fetch` and `fastbootDependencies` are not needed. It needs `ember-source` 6.4 or newer.
    pulls:
      - title: "FastBoot 7: render with a DOM, for classic and Vite apps"
        url: https://github.com/ember-fastboot/ember-cli-fastboot/pull/990
related:
  - prember-page-failed
  - fastboot-module-not-allowed
---

Without a global `fetch`, ember-data loads `node-fetch` through FastBoot. The error means that the package is not installed or not allowed. Removing `ember-fetch` can cause it, because that addon provided a `fetch`.

The text and its versions come from the code of ember-data and from a CI log. There are no reproduction steps yet.
