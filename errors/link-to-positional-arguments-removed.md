---
title: "`{{link-to}}` with positional arguments was removed"
stage: build
messages:
  - text: "Invoking the `<LinkTo>` component with positional arguments is deprecated."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-glimmer.link-to.positional-arguments`."
  - text: "The `query-params` helper is deprecated. Invoke `<LinkTo>` with the `@query` named argument and the `hash` helper instead."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-glimmer.link-to.positional-arguments`."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -{{#link-to "post" post.id (query-params page=2)}}Open{{/link-to}}
      +<LinkTo @route="post" @model={{post.id}} @query={{hash page=2}}>Open</LinkTo>
      ```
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
        {{#link-to "index"}}Home{{/link-to}}
    run: npx ember serve
    result: Open the page, and look at the terminal.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-glimmer-link-to-positional-arguments
---

ember-source 3.26 deprecated positional arguments on `link-to`, and 4.0 removed them.
