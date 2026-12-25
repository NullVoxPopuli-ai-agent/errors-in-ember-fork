---
title: '`"type": "module"` breaks ember-cli-build.js'
stage: build
messages:
  - text: "require is not defined in ES module scope, you can use import instead"
    package: ember-cli
    note: "Node.js prints the text, and ember-cli adds `Could not import(...)` with the path of the build file. Reproduced with ember-cli 5.12.0."
  - text: "require is not defined"
    package: "ember-cli"
    note: "In a Vite app, when `ember-cli-build.mjs` has `require.resolve(…)` from the README of an addon. In `babel.config.mjs` the text is the longer one."
fixes:
  - kind: change-config
    when: The app stays on the classic build
    steps: |
      Remove `"type": "module"` from `package.json`.
  - kind: change-config
    when: The app moves to Vite
    url: https://github.com/mainmatter/ember-vite-codemod
    steps: |
      Rename the file to `ember-cli-build.mjs`, and use `import` and `export default` in it, as new Vite apps do.
  - kind: change-config
    when: "The app builds with Vite, and you copied the config of an addon"
    steps: |
      Do not copy `require.resolve(…)` into the config of a Vite app. Move Babel plugins from `ember-cli-build.mjs` to `babel.config.mjs`, and write only their name:

      ```diff
      -require.resolve("ember-concurrency/async-arrow-task-transform"),
      +"ember-concurrency/async-arrow-task-transform",
      ```
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0
    run: |
      npm pkg set type=module
      pnpm ember build
  - title: "Classic config in a Vite app"
    packages:
      ember-cli: "7.5.0"
      ember-concurrency: "5.3.1"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-concurrency@5.3.1
    run: |
      sed -i "s|// Add options here|babel: { plugins: [require.resolve('ember-concurrency/async-arrow-task-transform')] },|" ember-cli-build.mjs
      pnpm vite build
related:
  - ember-cli-cleanup-error
---

With `"type": "module"`, Node.js reads every `.js` file as an ES module. The files of a classic app, such as `ember-cli-build.js` and `config/environment.js`, use `require`.
