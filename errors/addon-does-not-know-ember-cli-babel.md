---
title: "An addon says that the ember-cli-babel version is unsupported"
stage: build
messages:
  - text: "ember-test-selectors: You are using an unsupported ember-cli-babel version. data-test properties are not automatically stripped from your JS code."
    package: "ember-test-selectors"
    versions: "<7.0.0"
    note: "Only when the addon strips the selectors, which is the default in production."
  - text: "ember-compatibility-helpers: You are using an unsupported ember-cli-babel version, compatibility helper tranforms will not be included automatically"
    package: "ember-compatibility-helpers"
    versions: "<1.2.7"
fixes:
  - kind: upgrade-addon
    when: "The message starts with `ember-test-selectors`"
    package: "ember-test-selectors"
    version: "^7.0.0"
  - kind: pin-dependency
    when: "The message starts with `ember-compatibility-helpers`"
    package: "ember-compatibility-helpers"
    version: "^1.2.7"
    steps: |
      Another addon brings this one in. Look for it with `npm ls ember-compatibility-helpers`. If that addon has no newer version, override it.
affects:
  - packages:
      ember-cli-babel: ">=8.0.0"
      ember-test-selectors: "<7.0.0"
  - packages:
      ember-cli-babel: ">=8.0.0"
      ember-compatibility-helpers: "<1.2.7"
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-compatibility-helpers: "1.2.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-cli-babel@8 ember-compatibility-helpers@1.2.0
    run: npx ember build
---

These addons check for ember-cli-babel 6 or 7, and do not know version 8. The build goes on.

With ember-test-selectors, the `data-test-*` properties then stay in the JavaScript of the production build. With ember-compatibility-helpers, the version checks stay in the code and run in the browser.
