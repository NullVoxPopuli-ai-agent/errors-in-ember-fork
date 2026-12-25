---
title: "A test makes ember-data with an old test helper"
stage: test
messages:
  - text: |-
      Deprecated test syntax usage detected!

      	This test relies on a deprecated test setup that is no longer supported by EmberData. To resolve this you will need to be on a recent version of @ember/test-helpers AND your tests must use `setApplication()` instead of `setResolver()` and `module()` with `setup*Test()`instead of `moduleFor*()`.
    package: "ember-data"
    versions: ">=3.14.0 <4.2.0"
    note: "A deprecation warning, with the id `ember-data:legacy-test-helper-support`."
fixes:
  - kind: realign-dependencies
    packages:
      "@ember/test-helpers": "^5.8.1"
      "ember-qunit": "^9.2.1"
    steps: |
      Change `moduleForModel` and `moduleFor` to `setupTest`. `npx ember-qunit-codemod` does most of it.

      ```js
      module("Unit | Model | post", function (hooks) {
        setupTest(hooks);

        test("it exists", function (assert) {
          const store = this.owner.lookup("service:store");
          assert.ok(store.createRecord("post", {}));
        });
      });
      ```
---

The old helpers started only a part of the app, and ember-data was missing pieces there.
