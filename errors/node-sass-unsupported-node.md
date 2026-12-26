---
title: "`node-sass` does not support your version of Node"
stage: build
messages:
  - text: "Node Sass does not yet support your current environment: ${platform} with Unsupported runtime (${version})"
    package: "node-sass"
fixes:
  - kind: migrate-off-addon
    package: "node-sass"
    steps: |
      Replace `node-sass` by `sass`, which has no compiled part:

      ```shell
      npm uninstall node-sass
      npm install --save-dev sass
      ```

      In `ember-cli-build.js`, change `require("node-sass")` to `require("sass")`. ember-cli-sass 10 and newer find `sass` without that option.
reproductions:
  - packages:
      ember-source: "4.12.4"
      node-sass: "4.14.1"
    project: |
      npx --yes ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev node-sass@4.14.1 ember-cli-sass@10 --ignore-scripts
      sed -i "s|// Add options here|sassOptions: { implementation: require('node-sass') },|" ember-cli-build.js
      mv app/styles/app.css app/styles/app.scss
    run: npx ember build
related:
  - ember-cli-sass-no-implementation
---

`node-sass` has a compiled file for each version of Node, and there are none for new versions. Its authors ended support, and point to `sass`.
