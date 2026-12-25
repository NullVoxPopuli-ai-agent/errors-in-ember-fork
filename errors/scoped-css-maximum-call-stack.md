---
title: "ember-scoped-css 0.13 or older loops with ember-cli 5"
stage: build
messages:
  - text: "Maximum call stack size exceeded"
    package: "ember-scoped-css"
    versions: "<0.14.0"
    note: "`ember build` stops with only this line, and a `Cleanup error.`"
fixes:
  - kind: realign-dependencies
    packages:
      ember-scoped-css: "0.24.3"
      ember-scoped-css-compat: "^10.2.3"
affects:
  - packages:
      ember-scoped-css: "<0.14.0"
conflicts:
  - packages:
      ember-scoped-css: "<0.14.0"
      ember-cli: ">=5.0.0"
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
      ember-scoped-css: "0.12.1"
      ember-scoped-css-compat: "3.0.0"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-scoped-css@0.12.1 ember-scoped-css-compat@3.0.0
    run: npx ember build
related:
  - ember-cli-cleanup-error
links:
  - title: "ember-scoped-css: which versions fit together"
    url: https://github.com/auditboard/ember-scoped-css#compatibility
---

ember-scoped-css-compat removes the other CSS preprocessors and runs them itself. In ember-cli 5 the list that it gets is the real one, so it ends up running itself. ember-scoped-css 0.14.0 fixed this. ember-cli 4.12 is fine.
