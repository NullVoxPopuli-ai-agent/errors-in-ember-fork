---
title: "The `server` folder of the app has no `index.js`"
stage: build
messages:
  - text: "Cannot find module './server' from '${path}'"
    package: "ember-cli"
    versions: "<3.20.0"
fixes:
  - kind: change-code
    steps: |
      Delete the `server` folder if it is empty. If you need it for mocks or a proxy, add `server/index.js`, or generate one with `ember generate http-mock posts`.
  - kind: upgrade-addon
    package: "ember-cli"
    version: ">=3.20.0"
links:
  - title: "ember-cli/ember-cli issue 9029"
    url: https://github.com/ember-cli/ember-cli/issues/9029
---

When a folder with this name exists, `ember serve` loads it as server middleware. Git does not track empty folders, so one can stay behind after you switch branches.
