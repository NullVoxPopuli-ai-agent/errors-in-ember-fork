---
title: "ember-cli is too old for an async `ember-cli-build.js`"
stage: build
messages:
  - text: |-
      [object Promise] is not a Broccoli node
      used as output node
    package: broccoli
    note: "Reproduced with ember-cli 3.28.6, 4.4.1 and 4.8.1. ember-cli 4.9.2 works."
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli": "~4.12.3"
    steps: |
      ember-cli 4.12 works with ember-source 3.28, so you don't have to upgrade Ember for this. ember-cli 5 does not work with ember-source 3.28.
affects:
  - packages:
      "ember-cli": "<4.9.0"
conflicts:
  - packages:
      ember-cli: "<4.9.0"
      "@embroider/vite": ">=1.0.0"
reproductions:
  - packages:
      ember-cli: "4.8.1"
      ember-source: "3.28.12"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=4.12.3 devDependencies.ember-source=3.28.12
      echo '{{outlet}}' > app/templates/application.hbs
      npm install
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6
    run: |
      npm install --legacy-peer-deps --save-dev ember-cli@4.8.1 ember-source@3.28.12
      npx vite build
related:
  - vite-codemod-requirements
  - bower-dependencies-is-not-a-function
  - embroider-vite-prebuild-failed
---

A Vite app has `module.exports = async function` in `ember-cli-build.js`, because it loads `@embroider/vite` with `import()`. ember-cli 4.8 and older don't wait for the promise, and hand it to Broccoli as if it were the build.
