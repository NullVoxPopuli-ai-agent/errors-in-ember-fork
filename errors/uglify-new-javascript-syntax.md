---
title: "The production build can't minify new JavaScript syntax"
stage: build
messages:
  - text: "Unexpected token: punc (.)"
    package: "terser"
    note: "For example at `?.`"
  - text: "Unexpected token: eof (undefined)"
    package: "terser"
fixes:
  - kind: migrate-off-addon
    package: "ember-cli-uglify"
    replacement: "ember-cli-terser"
    steps: |
      In `ember-cli-build.js`, rename the options from `ember-cli-uglify` to `ember-cli-terser`, and `uglify` inside them to `terser`.
affects:
  - packages:
      "ember-cli-uglify": "*"
links:
  - title: "ember-cli/ember-cli issue 9290"
    url: https://github.com/ember-cli/ember-cli/issues/9290
  - title: "ember-cli/ember-cli issue 9206"
    url: https://github.com/ember-cli/ember-cli/issues/9206
---

When all browsers in `config/targets.js` support `?.` and `??`, Babel leaves them in the code. `ember-cli-uglify` has a version of Terser from before that syntax. New apps have `ember-cli-terser` since ember-cli 3.21.
