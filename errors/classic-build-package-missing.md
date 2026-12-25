---
title: A classic build needs a package that the app doesn't list
stage: build
messages:
  - text: "Missing template processor"
    package: ember-cli-preprocess-registry
    note: "`ember-cli-htmlbars` is missing. Reproduced with ember-cli 5.12.0."
  - text: "Cannot read properties of undefined (reading 'pkg')"
    package: ember-auto-import
    note: "`ember-cli-babel` is missing. The stack trace has `buildBabelOptions`. Reproduced with ember-auto-import 2.13.2."
  - text: "ReferenceError: requirejs is not defined"
    package: loader.js
    note: "`loader.js` is missing. In the browser, before the app starts."
fixes:
  - kind: change-config
    when: "`Missing template processor`"
    steps: |
      Add `ember-cli-htmlbars` to `devDependencies`.
  - kind: change-config
    when: "`reading 'pkg'`"
    steps: |
      Add `ember-cli-babel` to `devDependencies`.
  - kind: change-config
    when: "`requirejs is not defined`"
    steps: |
      Add `loader.js` to `devDependencies`.
affects:
  - packages:
      "ember-cli": "*"
    without: ["@embroider/vite"]
reproductions:
  - title: Without ember-cli-htmlbars
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0
      pnpm remove ember-cli-htmlbars
    run: pnpm ember build
  - title: Without ember-cli-babel
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0
      pnpm remove ember-cli-babel
    run: pnpm ember build
  - title: Without loader.js
    packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@5.12.0 ember-cli@5.12.0
      pnpm remove loader.js
    run: pnpm start
    result: "Open `http://localhost:4200`, and look at the browser console."
related:
  - v2-addon-needs-auto-import
  - embroider-webpack-version
---

ember-cli only uses build addons that are in the `package.json` of the app. A copy that another addon installed does not count. Cleaning up unused dependencies often removes these, because nothing in the app imports them.
