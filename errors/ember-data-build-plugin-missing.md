---
title: "The files of ember-data in `node_modules` are mixed up after an update"
stage: build
messages:
  - text: "Cannot find module './transforms/babel-plugin-convert-existence-checks-to-macros'"
    package: "@ember-data/private-build-infra"
    versions: ">=4.8.0 <4.12.0"
fixes:
  - kind: change-config
    steps: |
      Install again from nothing:

      ```sh
      rm -rf node_modules
      npm install
      ```
links:
  - title: "Forum: the same error, solved"
    url: https://discuss.emberjs.com/t/19935
---

The person who reported this had just updated ember-cli and ember-data to 4.10. The file is in the published package, but it was missing on disk.
