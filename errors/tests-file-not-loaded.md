---
title: "ember-cli says that the tests file was not loaded"
stage: test
messages:
  - text: 'The tests file was not loaded. Make sure your tests index.html includes "assets/tests.js".'
    package: ember-cli
    versions: ">=2.8.0 <6.5.0"
  - text: "Could not find module `@ember/test-helpers` imported from `${name}/tests/test-helper`"
    package: loader.js
    note: "One cause of it: ember-qunit 5 or newer in an app that doesn't list `@ember/test-helpers`."
fixes:
  - kind: realign-dependencies
    when: "The error before it is about `@ember/test-helpers`, and you have ember-source 3.28"
    packages:
      "ember-qunit": "^5.1.5"
      "@ember/test-helpers": "^2.6.0"
      "qunit": "^2.17.2"
    steps: |
      Up to ember-qunit 4, `qunit` and `@ember/test-helpers` came with it. Since version 5, the app has to list them itself, also when npm installs them for you.
  - kind: change-code
    when: There is another error before it
    steps: |
      Fix the first error in the output, and ignore this one.
  - kind: change-config
    when: This is the only error
    steps: |
      Check that `tests/index.html` loads the tests after the app:

      ```html
      <script src="{{rootURL}}assets/tests.js"></script>
      ```
related:
  - could-not-find-module
  - array-prototype-extensions-removed
  - ember-qunit-test-container-missing
---

At the end of the page, ember-cli checks if the tests have started to load. Often the file is there, but an error in `vendor.js`, `test-support.js` or `tests/test-helper.js` stopped it. The message then names the wrong cause.
