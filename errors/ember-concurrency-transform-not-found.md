---
title: "The Babel plugin of ember-concurrency is not where the config says"
stage: build
messages:
  - text: "Cannot find module 'ember-concurrency/async-arrow-task-transform'"
    package: "node"
    note: "With ember-concurrency 3 or older."
  - text: 'Could not resolve "ember-concurrency/async-arrow-task-transform" in file ${directory}'
    package: "@babel/core"
    note: "The same, from a Babel config."
  - text: "Cannot find module '${path}/ember-concurrency/dist/lib/babel-plugin-transform-ember-concurrency-async-tasks.js'"
    package: "node"
    note: "With ember-concurrency 4 or newer, and the path of version 2 or 3."
fixes:
  - kind: change-config
    when: "A classic app has ember-concurrency 2.3 to 3.1"
    steps: |
      Remove the plugin from `ember-cli-build.js`. ember-concurrency 2.3 to 3.1 adds its own.
  - kind: upgrade-addon
    when: "The app builds with Vite"
    package: "ember-concurrency"
    version: "^5.3.1"
    steps: |
      The path in the config is then right. Version 5 needs `task(async () => {})` everywhere.
  - kind: change-config
    when: "The path in the config has `lib/`"
    steps: |
      ```diff
      -require.resolve("ember-concurrency/lib/babel-plugin-transform-ember-concurrency-async-tasks")
      +require.resolve("ember-concurrency/async-arrow-task-transform")
      ```
affects:
  - packages:
      ember-concurrency: ">=2.3.0"
reproductions:
  - title: "In a Babel config"
    packages:
      ember-source: "7.5.0"
      ember-concurrency: "3.1.1"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-concurrency@3.1.1
    run: |
      sed -i 's|plugins: \[\[|plugins: ["ember-concurrency/async-arrow-task-transform", [|' babel.config.js
      pnpm vite build
  - title: "In ember-cli-build.js"
    packages:
      ember-source: "5.12.0"
      ember-concurrency: "3.1.1"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@3.1.1
    run: |
      sed -i "s|// Add options here|babel: { plugins: [require.resolve('ember-concurrency/async-arrow-task-transform')] },|" ember-cli-build.js
      npx ember build
related:
  - ember-concurrency-babel-config
links:
  - title: "ember-concurrency: upgrade to version 4"
    url: https://ember-concurrency.com/docs/v4-upgrade
---

Until version 3, ember-concurrency was a v1 addon that put its Babel plugin into the app. Since 4.0.0 it is a v2 addon, which can't change the config of the app, so the app has to add the plugin. The file got a new path in the same release.
