---
title: "A component with a template beside it does not export its own class"
stage: runtime
messages:
  - text: "`${path}` does not contain a `default export`. Did you forget to export the component class?"
    package: ember-cli-htmlbars
    versions: ">=4.0.0"
  - text: "`${path}` contains an `export { default }` re-export, but it has a co-located template. You must explicitly extend the component to assign it a different template."
    package: ember-cli-htmlbars
    versions: ">=6.3.0"
fixes:
  - kind: change-code
    when: The file has no `default` export
    steps: |
      ```diff
      -export class CounterBox extends Component {
      +export default class CounterBox extends Component {
      ```
  - kind: change-code
    when: The file exports the component of an addon or another file
    steps: |
      Extend the class, so that this component can have its own template.

      ```js
      import OldBox from "./old-box";

      export default class CounterBox extends OldBox {}
      ```

      Or delete the `.hbs` file, if the template of the other component is the right one.
reproductions:
  - title: No default export
    packages:
      ember-cli-htmlbars: "6.3.0"
      ember-source: "5.4.1"
    project: |
      npx --yes ember-cli@5.4.2 new my-app --lang en --skip-git --no-welcome
      cd my-app
      npm install --save-dev ember-source@5.4.1 ember-cli-htmlbars@6.3.0
    files:
      app/components/counter-box.hbs: |
        <b>1</b>
      app/components/counter-box.js: |
        import Component from '@glimmer/component';

        export class CounterBox extends Component {}
      tests/integration/counter-box-test.js: |
        import { module, test } from 'qunit';
        import { render, waitFor } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'my-app/tests/helpers';

        module('Integration | counter-box', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(hbs`<CounterBox />`);
            await waitFor('b');
            assert.dom('b').exists();
          });
        });
    run: npx ember test
  - title: Re-export
    packages:
      ember-cli-htmlbars: "6.3.0"
      ember-source: "5.4.1"
    project: |
      npx --yes ember-cli@5.4.2 new my-app --lang en --skip-git --no-welcome
      cd my-app
      npm install --save-dev ember-source@5.4.1 ember-cli-htmlbars@6.3.0
    files:
      app/components/counter-box.hbs: |
        <b>1</b>
      app/components/counter-box.js: |
        export { default } from './old-box';
      app/components/old-box.js: |
        import Component from '@glimmer/component';

        export default class OldBox extends Component {}
      tests/integration/counter-box-test.js: |
        import { module, test } from 'qunit';
        import { render, waitFor } from '@ember/test-helpers';
        import { hbs } from 'ember-cli-htmlbars';
        import { setupRenderingTest } from 'my-app/tests/helpers';

        module('Integration | counter-box', function (hooks) {
          setupRenderingTest(hooks);

          test('it renders', async function (assert) {
            await render(hbs`<CounterBox />`);
            await waitFor('b');
            assert.dom('b').exists();
          });
        });
    run: npx ember test
related:
  - component-template-set-twice
---

The build attaches `counter-box.hbs` to the default export of `counter-box.js`. When it finds none, it puts code in the file that throws this error. The build passes, and the error appears when something renders the component.

Before 6.3.0, a re-export did not get its own message.
