---
title: "`tests/index.html` has no container for the tests"
stage: test
messages:
  - text: "Cannot read properties of null (reading 'classList')"
    package: ember-source
    versions: "<4.5.0"
    note: 'Seen with ember-source 3.28.12. Every test that starts the app fails with it, as in `Promise rejected before "it renders"`.'
  - text: "Could not find rootElement (#ember-testing)"
    package: ember-source
    versions: ">=4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it. Seen with ember-source 5.4.1 and 6.4.0."
fixes:
  - kind: change-config
    steps: |
      Add the container to `tests/index.html`, after `{{content-for "test-body"}}`:

      ```html
      <div id="qunit"></div>
      <div id="qunit-fixture">
        <div id="ember-testing-container">
          <div id="ember-testing"></div>
        </div>
      </div>
      ```
related:
  - application-root-element
  - assert-dom-is-not-a-function
  - tests-file-not-loaded
links:
  - title: Migration guide
    url: https://github.com/emberjs/ember-qunit/blob/main/docs/migration.md
---

Tests render the app into `#ember-testing`. Up to version 4, ember-qunit added that element to the page. Since version 5, it has to be in the `tests/index.html` of the app. Apps made before ember-cli 3.24 don't have it.
