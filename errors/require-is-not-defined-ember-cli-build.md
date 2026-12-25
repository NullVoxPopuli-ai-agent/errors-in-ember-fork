---
title: '`"type": "module"` breaks ember-cli-build.js'
stage: build
messages:
  - text: "require is not defined in ES module scope, you can use import instead"
    package: ember-cli
    note: "Node.js prints the text, and ember-cli adds `Could not import(...)` with the path of the build file. Reproduced with ember-cli 5.12.0."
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
related:
  - ember-cli-cleanup-error
---

With `"type": "module"`, Node.js reads every `.js` file as an ES module. The files of a classic app, such as `ember-cli-build.js` and `config/environment.js`, use `require`.
