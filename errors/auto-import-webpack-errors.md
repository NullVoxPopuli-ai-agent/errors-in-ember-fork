---
title: "webpack failed inside ember-auto-import"
stage: build
messages:
  - text: "webpack returned errors to ember-auto-import"
    package: "ember-auto-import"
    versions: ">=0.2.0"
fixes:
  - kind: change-config
    steps: |
      The reason is printed above this line. `Module not found: Can't resolve 'path'` or `'buffer'` means that a package needs a Node module. webpack 5 no longer adds those by itself:

      ```js
      // ember-cli-build.js
      autoImport: {
        webpack: {
          resolve: { fallback: { path: false, buffer: require.resolve("buffer/") } },
        },
      }
      ```

      `false` gives an empty module, which is enough when the code path never runs in a browser.
---

This is a general message. The error from webpack that comes before it has the cause.
