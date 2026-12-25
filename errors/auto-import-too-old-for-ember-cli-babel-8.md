---
title: "`ember-auto-import` is too old for `ember-cli-babel` 8"
stage: build
messages:
  - text: "don't know how to setup a parser for Babel version ${version} (used by ${name})"
    package: ember-auto-import
    versions: "<2.2.0"
    note: "The version in the text is the major version of `ember-cli-babel`, not of Babel. Reproduced with ember-auto-import 1.12.2 and 2.0.0."
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli-babel": "^8.3.2"
      "ember-auto-import": "^2.13.2"
      "webpack": "^5.114.3"
    steps: |
      ember-auto-import 2 does not bring its own webpack, so add `webpack` to the app. An Ember 3.28 app built and passed its tests with these versions.
  - kind: upgrade-addon
    when: You can't move to ember-auto-import 2 yet
    package: ember-cli-babel
    version: "^7.26.11"
    steps: |
      Stay on the last 7.x version. It works with ember-auto-import 1.
conflicts:
  - packages:
      ember-cli-babel: ">=8.0.0"
      ember-auto-import: "<2.2.0"
    without: ["@embroider/vite"]
reproductions:
  - packages:
      ember-cli-babel: "8.3.2"
      ember-auto-import: "1.12.2"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-cli-babel@8.3.2 ember-auto-import@1.12.2 ember-source@3.28.12
    run: npx ember build
related:
  - v2-addon-needs-auto-import
---

ember-auto-import 1 reads the JavaScript of the app a second time to find its imports. It picks a parser by the major version of `ember-cli-babel`, and knows only 6 and 7.

The app blueprint of ember-cli 3.28 has ember-auto-import 1, so this is the first error after an upgrade to `ember-cli-babel` 8.
