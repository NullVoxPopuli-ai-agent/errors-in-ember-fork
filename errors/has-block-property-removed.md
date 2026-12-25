---
title: "`hasBlock` and `hasBlockParams` were removed"
stage: build
messages:
  - text: "`${name}` is deprecated. Use `${name}` instead. ${sourceInformation}"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `has-block-and-has-block-params`."
fixes:
  - kind: change-code
    when: "The template is in your app"
    steps: |
      ```diff
      -{{#if hasBlock}}{{yield}}{{/if}}
      +{{#if (has-block)}}{{yield}}{{/if}}
      ```

      `(has-block-params)` replaces `hasBlockParams` in the same way.
  - kind: change-code
    when: "The template is in an addon"
    steps: |
      Upgrade the addon. On ember-source 4 or newer the old property is always undefined, so the addon renders as if it had no block.
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <Panel>Panel</Panel>
      app/components/panel.hbs: |
        {{#if hasBlock}}{{yield}}{{/if}}
    run: npx ember serve
    result: Open the page, and look at the terminal.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/has-block-and-has-block-params
---

Ember replaced the `hasBlock` property with the `(has-block)` helper, which can also ask about a named block.
