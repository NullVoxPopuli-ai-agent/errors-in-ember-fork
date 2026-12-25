---
title: "`htmlSafe` and `isHTMLSafe` moved to `@ember/template`"
stage: build
messages:
  - text: "htmlSafe is not implemented in the `@ember/string` package. Please import from `@ember/template` instead."
    package: "@ember/string"
    versions: ">=3.0.1 <4.0.1"
  - text: "isHTMLSafe is not implemented in the `@ember/string` package. Please import from `@ember/template` instead."
    package: "@ember/string"
    versions: ">=3.0.1 <4.0.1"
fixes:
  - kind: change-code
    when: "The import is in your own code"
    steps: |
      ```diff
      -import { htmlSafe, isHTMLSafe } from "@ember/string";
      +import { htmlSafe, isHTMLSafe } from "@ember/template";
      ```
  - kind: change-code
    when: "The import is in an addon"
    steps: |
      Upgrade the addon. If it has no newer release, patch the import with `pnpm patch`, or move off the addon.
reproductions:
  - packages:
      ember-source: "4.12.4"
      "@ember/string": "3.1.1"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.@ember/string=3.1.1
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import { htmlSafe } from '@ember/string';

        export function initialize() {
          return htmlSafe('<b>Ada</b>');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - ember-string-module-missing
---

Both functions mark a string as HTML that is safe to render, which is a template concern. Ember moved them to `@ember/template` and later removed them from `@ember/string`.
