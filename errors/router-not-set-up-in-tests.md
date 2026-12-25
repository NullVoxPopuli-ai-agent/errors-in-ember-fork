---
title: "The router is not set up in a rendering or unit test"
stage: test
messages:
  - text: "Cannot read properties of undefined (reading 'generate')"
    package: "ember-source"
    versions: ">=3.26.0 <3.28.1"
    note: "The text of the browser. The name in quotes depends on the method of the router service."
  - text: "Cannot read property 'generate' of undefined"
    package: "ember-source"
    versions: ">=3.26.0 <3.28.1"
    note: "The same, in old browsers."
fixes:
  - kind: change-code
    steps: |
      Set up the router before the test:

      ```js
      hooks.beforeEach(function () {
        this.owner.setupRouter();
      });
      ```
  - kind: upgrade-addon
    package: "ember-source"
    version: ">=3.28.1"
related:
  - method-lost-its-this
links:
  - title: "emberjs/ember.js issue 19494"
    url: https://github.com/emberjs/ember.js/issues/19494
  - title: "emberjs/ember.js issue 16831"
    url: https://github.com/emberjs/ember.js/issues/16831
---

Only application tests start the router. `urlFor` and `recognize` of the router service need it. Ember 3.24 and 3.25 set it up on first use, 3.26 did not, and 3.28.1 does again.
