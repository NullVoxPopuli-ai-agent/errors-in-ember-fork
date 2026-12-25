---
title: "ember-try says that a command exited"
stage: test
messages:
  - text: "${command} exited with nonzero status"
    package: "ember-try"
    versions: ">=0.0.1 <0.1.0"
  - text: "The command ${commandArgs} exited ${errorCode}"
    package: "ember-try"
    versions: ">=0.1.0"
fixes:
  - kind: change-config
    steps: |
      The output of the command is above this line. To see it alone, run only that scenario and keep its packages:

      ```sh
      ember try:one ember-release --skip-cleanup
      ember test --server
      ```

      Restore `package.json` and `node_modules` when you are done.
---

The command itself failed in this scenario, for example `ember test`. Look for the error of that command on this site.
