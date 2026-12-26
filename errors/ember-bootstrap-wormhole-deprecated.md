---
title: "ember-bootstrap: inserting the wormhole element is deprecated"
stage: build
messages:
  - text: "Inserting the element used by Ember Bootstrap as wormhole target for modals and tooltips is deprecated."
    package: "ember-bootstrap"
    versions: ">=6.2.0"
fixes:
  - kind: change-config
    steps: |
      Add the element to `app/index.html`, inside `<body>`:

      ```html
      <div id="ember-bootstrap-wormhole"></div>
      ```

      Then turn the old behavior off in `ember-cli-build.js`:

      ```js
      "ember-bootstrap": {
        insertEmberWormholeElementToDom: false,
      },
      ```
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-bootstrap: "6.7.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-bootstrap@6.7.0 bootstrap@5
    run: npx ember build
---

Modals and tooltips render into this element. ember-bootstrap 7 does not add it for you.
