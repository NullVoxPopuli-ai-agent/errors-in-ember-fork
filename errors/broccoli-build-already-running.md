---
title: "A second save during a rebuild stops the build"
stage: build
messages:
  - text: "Cannot start a build if one is already running"
    package: "broccoli"
    versions: ">=2.0.0"
    note: "Reported often with 3.4.0."
fixes:
  - kind: pin-dependency
    package: "broccoli"
    version: "^3.4.1"
    parent: "ember-cli"
    steps: |
      Then restart `ember serve`.
links:
  - title: "ember-cli/ember-cli issue 9127"
    url: https://github.com/ember-cli/ember-cli/issues/9127
  - title: "ember-cli/ember-cli issue 9230"
    url: https://github.com/ember-cli/ember-cli/issues/9230
---

Broccoli 3.4.0 tried to stop the current build when a file changed, and start again. That failed when two files changed quickly, and live reload did not recover. Broccoli 3.4.1 removed the feature. ember-cli 3.17 can bring 3.4.0.
