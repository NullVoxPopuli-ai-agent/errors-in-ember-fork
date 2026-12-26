---
title: "`a11yAudit` found accessibility violations"
stage: test
messages:
  - text: "The page should have no accessibility violations. Violations:"
    package: "ember-a11y-testing"
fixes:
  - kind: change-code
    steps: |
      Each violation has a link to its rule, and the HTML of the element. Fix the template. In this example, `<img>` needs an `alt` attribute.
  - kind: change-config
    when: "The rule does not fit this test"
    steps: |
      Turn a rule off for one audit:

      ```js
      await a11yAudit({ rules: { "color-contrast": { enabled: false } } });
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-a11y-testing: "8.0.1"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-a11y-testing@8.0.1 axe-core@4
    files:
      tests/integration/example-test.gjs: |
        import { module, test } from "qunit";
        import { render } from "@ember/test-helpers";
        import { setupRenderingTest } from "ember-qunit";
        import { a11yAudit } from "ember-a11y-testing/test-support";

        module("example", function (hooks) {
          setupRenderingTest(hooks);

          test("audit", async function (assert) {
            await render(<template><img src="/logo.png" /></template>);
            await a11yAudit();
            assert.ok(true);
          });
        });
    run: pnpm test
---

New versions of axe-core add rules, so an upgrade of ember-a11y-testing or axe-core can fail a test that passed before.
