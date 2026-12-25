---
title: "Production builds of older ember-cli versions fail on Node.js 23 and newer"
stage: build
messages:
  - text: "util.isRegExp is not a function"
    package: clean-css
    note: "Only in a production build. The line before it is `Build Error (broccoli-persistent-filter:CleanCSSFilter)`. Reproduced on Node.js 24.12.0 with ember-cli 3.28.6, 4.4.1 and 4.12.3."
fixes:
  - kind: realign-dependencies
    when: You have ember-source 4.12 or newer
    packages:
      "ember-cli": "^5.0.0"
    steps: |
      ember-cli 5 no longer makes the CSS smaller by itself. Add `ember-cli-clean-css` to `devDependencies` to keep that.
  - kind: change-config
    when: "You have ember-source 3.28, which needs ember-cli 4.12 or older"
    steps: |
      Build on Node.js 22 or older. Development builds and tests also work on Node.js 24.
affects:
  - packages:
      "ember-cli": "<5.0.0"
reproductions:
  - packages:
      ember-cli: "4.12.3"
      ember-source: "4.12.4"
      node: "24.12.0"
    project: |
      npx --yes ember-cli@4.12.3 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm install --save-dev ember-cli@4.12.3 ember-source@4.12.4
    run: npx --yes node@24.12.0 node_modules/ember-cli/bin/ember build --environment=production
related:
  - cli-node-version
  - node-version-incompatible
---

Production builds make the CSS smaller with `clean-css`. ember-cli 4 and older bring a `clean-css` 3, which uses `util.isRegExp`. Node.js 23 removed that function. ember-cli 5 does not depend on it any more.
