---
title: "A template plugin reads `original` of a literal"
stage: build
messages:
  - text: "The original property on literal nodes is deprecated, use value instead"
    package: "ember-source"
    versions: ">=5.9.0 <6.4.0"
fixes:
  - kind: upgrade-addon
    package: "ember-test-selectors"
    version: "^7.0.0"
    steps: |
      Upgrade the addon that has the template plugin. The message does not name it. ember-test-selectors 6 is one that causes it.
  - kind: change-code
    when: "The plugin is your own"
    steps: |
      For a string, number or boolean in the template, read `node.value` and not `node.original`.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-test-selectors: "6.0.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-test-selectors@6.0.0
    run: npx ember build --environment production
---

Template plugins change templates while they compile. The app still works with this deprecation.
