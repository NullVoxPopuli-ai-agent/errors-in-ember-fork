---
title: "A test waiter ends without a beginning, or begins twice"
stage: test
messages:
  - text: "testWaiter.endAsync called with no preceding testWaiter.beginAsync call."
    package: "@ember/test-waiters"
    versions: ">=3.0.2"
  - text: "endAsync called with no preceding beginAsync call."
    package: "@ember/test-waiters"
    versions: "<3.0.2"
  - text: "beginAsync called for ${token} but it is already pending."
    package: "@ember/test-waiters"
fixes:
  - kind: change-code
    steps: |
      Keep the token that `beginAsync` returns, and give it to `endAsync` once:

      ```js
      const token = waiter.beginAsync();

      try {
        await work();
      } finally {
        waiter.endAsync(token);
      }
      ```
  - kind: change-code
    when: The waiter follows one promise
    steps: |
      Use `waitForPromise`, which makes both calls for you:

      ```js
      import { waitForPromise } from "@ember/test-waiters";

      await waitForPromise(work());
      ```
reproductions:
  - packages:
      "@ember/test-waiters": "4.1.2"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-waiters@4.1.2
    files:
      tests/unit/example-test.js: |
        import { module, test } from 'qunit';
        import { buildWaiter } from '@ember/test-waiters';

        const waiter = buildWaiter('my-app:example');

        module('Unit | example', function () {
          test('end without begin', function (assert) {
            waiter.endAsync({});
            assert.ok(true);
          });

          test('begin twice', function (assert) {
            const token = waiter.beginAsync();
            waiter.beginAsync(token);
            assert.ok(true);
          });
        });
    run: "npx ember test"
related:
  - test-waiters-multiple-copies
links:
  - title: "Keep `beginAsync` and `endAsync` in the same block"
    url: https://github.com/emberjs/ember-test-waiters#keep-beginasyncendasync-in-same-block-scope
---

A waiter tells `settled()` that something is still running. It counts with tokens, one for each `beginAsync`. The error means that `endAsync` got a token that the waiter doesn't know, or that `beginAsync` got one that is still in use.
