---
title: "`ember test` needs a newer Node.js because of testem"
stage: test
messages:
  - text: |-
      require() of ES Module ${path}/execa/index.js from ${path}/testem/lib/utils/fileutils.js not supported.
      Instead change the require of index.js in ${path}/testem/lib/utils/fileutils.js to a dynamic import() which is available in all CommonJS modules.
    package: testem
    versions: ">=3.19.0"
    note: "With the code `ERR_REQUIRE_ESM`. Seen with testem 3.21.5 on Node.js 16. `ember build` still works."
fixes:
  - kind: change-config
    when: The app works on newer Node.js versions
    steps: |
      Use Node.js 20.19, 22.12 or newer. A new ember-cli 3.28 app builds and passes its tests on Node.js 20.19.
  - kind: pin-dependency
    when: You have to stay on an old Node.js version
    package: testem
    version: "3.18.0"
reproductions:
  - packages:
      node: "16.20.2"
      testem: "3.21.5"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --lang en
      cd my-app
      npm install --save-dev testem@3.21.5
    run: "npx --yes node@16.20.2 node_modules/ember-cli/bin/ember test"
    result: "The last command runs ember-cli on Node.js 16. The ones before it need Node.js 20.19 or newer."
related:
  - node-version-incompatible
  - cli-node-version
---

testem 3.19 moved to a version of `execa` that is an ES module. Old versions of Node.js can't `require()` one. ember-cli allows any testem 3, so an app without a lockfile gets the new testem even when nothing in its `package.json` changed.
