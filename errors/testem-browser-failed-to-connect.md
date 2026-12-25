---
title: "Chrome starts, but the tests page never connects"
stage: test
messages:
  - text: "Browser failed to connect within ${seconds}s. testem.js not loaded?"
    package: "testem"
    versions: ">=1.14.0"
fixes:
  - kind: change-config
    when: "`testem.js` has `--disable-gpu` and `--disable-software-rasterizer`"
    steps: |
      Remove `--disable-gpu` from the Chrome arguments in `testem.js`:

      ```diff
       ci: [
         process.env.CI ? "--no-sandbox" : null,
         "--headless",
      -  "--disable-gpu",
         "--disable-dev-shm-usage",
      ```
  - kind: change-config
    when: "It still fails"
    steps: |
      Check that `tests/index.html` loads `/testem.js`, and that the tests page opens in a normal browser with `ember test --server`. On a slow machine, set `browser_start_timeout` in `testem.js` to more seconds.
related:
  - cli-tests-failed-exit-code
links:
  - title: "ember-cli/ember-cli issue 8778"
    url: https://github.com/ember-cli/ember-cli/issues/8778
---

Testem waits for a message from the page. Headless Chrome 76 and newer hang with those two arguments together. Apps from ember-cli before 3.12 have both.
