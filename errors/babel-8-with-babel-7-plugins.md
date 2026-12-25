---
title: The app has Babel 8, and its Babel plugins need Babel 7
stage: build
messages:
  - text: 'Requires Babel "^7.0.0-0", but was loaded with "${version}".'
    package: "@babel/core"
    note: "Reproduced with @babel/core 8.1.9 in a new ember-source 7.5 Vite app."
awaiting:
  - release: "`@rollup/plugin-babel` with support for Babel 8"
    checked: "2026-12-25"
    note: |
      Version 7.2.1 accepts only `@babel/core` 7. npm then refuses to install, and pnpm only warns. The first pull request keeps Babel 7, and the second one drops it.
    pulls:
      - title: "feat(babel): allow Babel 8 alongside Babel 7"
        url: https://github.com/rollup/plugins/pull/2060
      - title: "feat(babel)!: support Babel 8"
        url: https://github.com/rollup/plugins/pull/2021
  - release: "`ember-cli-babel` with support for Babel 8"
    checked: "2026-12-25"
    note: |
      Version 8.3.2 accepts only `@babel/core` 7. The pull request is a draft.
    pulls:
      - title: Support Babel 8 alongside Babel 7
        url: https://github.com/emberjs/ember-cli-babel/pull/537
  - release: "`ember-auto-import` with support for Babel 8"
    checked: "2026-12-25"
    note: |
      The pull request is a draft. Its full test suite needs an `ember-cli-babel` that supports Babel 8.
    pulls:
      - title: Support Babel 8 alongside Babel 7
        url: https://github.com/embroider-build/ember-auto-import/pull/720
links:
  - title: "Move the generated app to Babel 8 and ESLint 10 (merged)"
    url: https://github.com/ember-cli/ember-app-blueprint/pull/351
fixes:
  - kind: realign-dependencies
    packages:
      "@babel/core": "^7.29.17"
  - kind: upgrade-addon
    when: The error names `ember-concurrency/async-arrow-task-transform`
    package: ember-concurrency
    version: "^5.3.0"
    steps: |
      5.2 accepts only Babel 7. 5.3 accepts Babel 7 and 8.
reproductions:
  - packages:
      "@babel/core": "8.1.9"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 @babel/core@8.1.9
    run: pnpm vite build
---

The Ember app blueprint uses Babel 7 up to version 7.6, with plugins of the same major version. Dependency update bots often offer `@babel/core` 8 by itself.

From 7.7 on, which is in alpha, the blueprint uses Babel 8. For npm it adds an override, because `@rollup/plugin-babel` still asks for Babel 7.
