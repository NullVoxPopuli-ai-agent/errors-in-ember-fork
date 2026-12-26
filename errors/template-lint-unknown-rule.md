---
title: "`ember-template-lint` does not know a rule from your config"
stage: lint
messages:
  - text: "Invalid rule configuration found: ${rule}"
    package: "ember-template-lint"
  - text: "Definition for rule '${rule}' was not found"
    package: "ember-template-lint"
fixes:
  - kind: change-config
    steps: |
      Remove the rule from `.template-lintrc.js` or `.template-lintrc.mjs`, or use its new name. For `img-alt-attributes`:

      ```diff
       rules: {
      -  "img-alt-attributes": true,
      +  "require-valid-alt-text": true,
       },
      ```

      The [list of rules](https://github.com/ember-template-lint/ember-template-lint/tree/main/docs/rule) has the names of the newest version.
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-template-lint: "7.9.4"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-template-lint@7.9.4
    files:
      .template-lintrc.mjs: |
        export default {
          extends: "recommended",
          rules: { "img-alt-attributes": true },
        };
    run: pnpm lint:hbs
---

Major versions of ember-template-lint rename and remove rules. A config that keeps an old name fails for each file.
