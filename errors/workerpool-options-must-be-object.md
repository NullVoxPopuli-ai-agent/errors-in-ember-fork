---
title: "An old `workerpool` does not work with Node 16"
stage: build
messages:
  - text: 'The "options" argument must be of type object. Received an instance of Array'
    package: "node"
    note: "Node prints it as `TypeError [ERR_INVALID_ARG_TYPE]`."
fixes:
  - kind: pin-dependency
    package: "workerpool"
    version: "^2.3.4"
    steps: |
      Often, `npm update workerpool` is enough, because the addons allow this version. The old one is only in the lockfile.
related:
  - cli-node-version
links:
  - title: "ember-cli/ember-cli issue 9698"
    url: https://github.com/ember-cli/ember-cli/issues/9698
---

`workerpool` runs Babel in several processes. Before 2.3.4, it gave Node an extra argument by mistake, and Node 16 checks for that. Old versions of `ember-data` and `ember-cli-flash` bring it.
