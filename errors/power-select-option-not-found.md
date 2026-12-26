---
title: "`selectChoose` can't find the option"
stage: test
messages:
  - text: 'You called "selectChoose" with ''${option}'' but "${option}" didn''t match any option'
    package: "ember-power-select"
fixes:
  - kind: change-code
    steps: |
      Compare the text with the options on the page. The options can come from a request that is not done, or that failed. Wait for them:

      ```js
      import { waitFor } from "@ember/test-helpers";
      import { clickTrigger, selectChoose } from "ember-power-select/test-support";

      await clickTrigger(".country");
      await waitFor(".ember-power-select-option:not([aria-disabled])");
      await selectChoose(".country", "Portugal");
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-power-select: "9.0.7"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-power-select@9.0.7 ember-basic-dropdown ember-concurrency@5.3.0
    files:
      tests/integration/example-test.gjs: |
        import { module, test } from "qunit";
        import { render } from "@ember/test-helpers";
        import { setupRenderingTest } from "ember-qunit";
        import PowerSelect from "ember-power-select/components/power-select";
        import { selectChoose } from "ember-power-select/test-support";

        const options = ["Lisbon"];
        const onChange = () => {};

        module("example", function (hooks) {
          setupRenderingTest(hooks);

          test("choose", async function (assert) {
            await render(
              <template>
                <div class="city">
                  <PowerSelect @options={{options}} @onChange={{onChange}} as |city|>{{city}}</PowerSelect>
                </div>
                <div id="ember-basic-dropdown-wormhole"></div>
              </template>,
            );
            await selectChoose(".city", "Porto");
            assert.ok(true);
          });
        });
    run: pnpm test
---

The first value in the message is what the test asked for. It matches an option when the option contains the text.
