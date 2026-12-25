---
title: "ember-cli does not understand the version of Watchman"
stage: build
messages:
  - text: "Invalid watchman found, version: [${version}] did not satisfy [>= 3.0.0]."
    package: "watch-detector"
    versions: "<1.0.1"
fixes:
  - kind: pin-dependency
    package: "watch-detector"
    version: "^1.0.1"
    steps: |
      Or update ember-cli to 4.0 or newer, which needs this version.
links:
  - title: "ember-cli/ember-cli issue 9531"
    url: https://github.com/ember-cli/ember-cli/issues/9531
---

Watchman now uses dates as versions, such as `20210328.072220.0`. The old check could not read them, so ember-cli watched files without Watchman, which is slower.
