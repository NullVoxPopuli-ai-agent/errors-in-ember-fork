---
title: "ember-bootstrap: the `bootstrap` package is missing"
stage: build
messages:
  - text: "For Bootstrap 4 support this version of ember-bootstrap requires at least Bootstrap ${minimum}, but you have ${version}. Please run `ember generate ember-bootstrap` to update your dependencies!"
    package: "ember-bootstrap"
    versions: ">=1.0.0"
fixes:
  - kind: realign-dependencies
    packages:
      bootstrap: "^4.6.2"
    steps: |
      Install the version of Bootstrap that `bootstrapVersion` in `ember-cli-build.js` names.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-bootstrap: "4.9.0"
    project: |
      npx --yes ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-bootstrap@4.9.0
    run: npx ember build
related:
  - addon-imports-package-that-app-lacks
---

`undefined` in the message means that the app has no `bootstrap` in its `node_modules`. Bower installed it in older apps.

The build may go on after this warning. With Embroider it stops, with `Cannot find module 'bootstrap/package.json'`.
