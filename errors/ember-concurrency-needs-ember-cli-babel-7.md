---
title: "ember-concurrency 2.3 needs ember-cli-babel 7"
stage: build
messages:
  - text: 'Requires Babel "^7.0.0-0", but was loaded with "6.26.3".'
    package: "ember-cli-babel"
    note: "In a `Build Error (broccoli-persistent-filter:Babel > [Babel: ${app}])`."
fixes:
  - kind: realign-dependencies
    packages:
      ember-cli-babel: "^7.26.11"
    steps: |
      Seen with ember-source 3.12.4 and ember-concurrency 2.3.7.
  - kind: pin-dependency
    when: "The app stays on ember-cli-babel 6"
    package: "ember-concurrency"
    version: "~2.2.1"
    steps: |
      The last version without the Babel plugin.
affects:
  - packages:
      ember-concurrency: ">=2.3.0 <4.0.0"
conflicts:
  - packages:
      ember-concurrency: ">=2.3.0 <4.0.0"
      ember-cli-babel: "<7.0.0"
reproductions:
  - packages:
      ember-source: "3.12.4"
      ember-cli-babel: "6.18.0"
      ember-concurrency: "2.3.7"
    project: |
      npx --yes ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.12.4
      npm pkg delete devDependencies.ember-data
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@2.3.7
    run: npx ember build
related:
  - babel-8-with-babel-7-plugins
---

ember-concurrency 2.3.0 to 3.1.1 adds a Babel plugin to the app, for `task(async () => {})`. The plugin is for Babel 7, and ember-cli-babel 6 has Babel 6.
