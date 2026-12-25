---
title: "`projectRoot` and `ember-cli-build.js` are in one folder"
stage: build
messages:
  - text: "Both `ember-addon.projectRoot` and `ember-cli-build.js` exist as part of `${directory}`"
    package: "ember-cli"
    versions: ">=3.28.0"
fixes:
  - kind: change-config
    steps: |
      Remove `projectRoot` from `ember-addon` in this `package.json`, or remove the `ember-cli-build.js` beside it.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    run: |
      npm pkg set ember-addon.projectRoot=lib
      npx ember build --environment=development
---

`projectRoot` points to the real project from a folder that has none, such as the root of a monorepo.
