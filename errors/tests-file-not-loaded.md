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
affects:
  - packages:
      "ember-cli": "*"
reproductions:
  - packages:
      ember-cli: "3.28.6"
      ember-qunit: "5.0.0"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm uninstall @ember/test-helpers qunit
      npm install --save-dev ember-qunit@5.0.0
    files:
      tests/test-helper.js: |
        import Application from 'my-app/app';
        import config from 'my-app/config/environment';
        import { setApplication } from '@ember/test-helpers';
        import { start } from 'ember-qunit';

        setApplication(Application.create(config.APP));

        start();
    run: "npx ember test"
related:
  - could-not-find-module
  - array-prototype-extensions-removed
  - ember-qunit-test-container-missing
---

At the end of the page, ember-cli checks if the tests have started to load. Often the file is there, but an error in `vendor.js`, `test-support.js` or `tests/test-helper.js` stopped it. The message then names the wrong cause.
