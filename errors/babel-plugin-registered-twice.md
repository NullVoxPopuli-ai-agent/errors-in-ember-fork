---
title: "The same Babel plugin is in the config twice"
stage: build
messages:
  - text: "Duplicate plugin/preset detected."
    package: "@babel/core"
fixes:
  - kind: change-config
    steps: |
      The error lists the duplicates. Look at `alias` to see which plugin it is, and remove one of the two from `babel.config.mjs`.
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-concurrency: "5.3.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-concurrency@5.3.0
      sed -i 's|  plugins: \[|  plugins: ["ember-concurrency/async-arrow-task-transform", "ember-concurrency/async-arrow-task-transform",|' babel.config.mjs
    run: pnpm build
related:
  - ember-concurrency-babel-config
---

This happens when a codemod or a merge adds a plugin that the config already had, such as the one of ember-concurrency.
