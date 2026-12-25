---
title: "`ember-fetch` is missing from the app"
stage: build
messages:
  - text: |-
      Ember fetch is not installed as top-level dependency of the application using fastboot. Add ember-fetch as dependecy in application's package.json.
            For details check here - https://github.com/ember-cli/ember-fetch#top-level-addon
    package: "ember-fetch"
    versions: ">=7.0.0"
  - text: "[ember-fetch] Could not find `ember-cli-babel` addon, opting out of transpilation!"
    package: "ember-fetch"
    versions: ">=6.1.1"
    note: "A warning."
fixes:
  - kind: migrate-off-addon
    package: "ember-fetch"
    steps: |
      Use the `fetch` of the browser and of Node.

      ```diff
      -import fetch from "fetch";
      ```

      Remove `ember-fetch` from `package.json`. In tests, wrap requests with `waitForPromise` from `@ember/test-waiters`, because `ember-fetch` did that for you.
  - kind: change-config
    when: "Another addon needs it"
    steps: |
      Add `ember-fetch` to the `dependencies` of the app.
---

`ember-fetch` is a polyfill for browsers without `fetch`. All browsers that Ember supports have it now.
