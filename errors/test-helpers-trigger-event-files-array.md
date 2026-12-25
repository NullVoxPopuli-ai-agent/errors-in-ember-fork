---
title: "`triggerEvent` gets the files as an array"
stage: test
messages:
  - text: "Please pass an object with a files array to `triggerEvent` instead of passing the `options` param as an array to."
    package: "@ember/test-helpers"
    versions: ">=2.0.0"
  - text: "Passing the `options` param as an array to `triggerEvent` for file inputs is deprecated. Please pass an object with a key `files` containing the array instead."
    package: "@ember/test-helpers"
    versions: ">=1.0.0 <2.0.0"
    note: "A deprecation warning."
fixes:
  - kind: change-code
    steps: |
      Put the array in an object:

      ```diff
      -await triggerEvent("input", "change", [file]);
      +await triggerEvent("input", "change", { files: [file] });
      ```
reproductions:
  - packages:
      "@ember/test-helpers": "2.9.6"
      node: "20.19.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev @ember/test-helpers@2.9.6
    files:
      tests/integration/example-test.js: |
        import { module, test } from 'qunit';
        import { setupRenderingTest } from 'ember-qunit';
        import { render, triggerEvent } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';

        module('Integration | example', function (hooks) {
          setupRenderingTest(hooks);

          test('it uploads', async function (assert) {
            await render(hbs`<input type="file">`);
            await triggerEvent('input', 'change', [new Blob(['a'])]);
            assert.ok(true);
          });
        });
    run: "npx ember test"
---

The third argument of `triggerEvent` holds the options of the event. For a file input, it used to accept only the files too.
