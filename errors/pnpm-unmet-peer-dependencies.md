---
title: pnpm reports unmet peer dependencies between Ember packages
stage: install
messages:
  - text: "ERR_PNPM_PEER_DEP_ISSUES  Unmet peer dependencies"
    package: pnpm
    note: "Stops the install, only when `strictPeerDependencies` is on. Seen with pnpm 10.28."
  - text: "✕ unmet peer ${package}@${range}: found ${version}"
    package: pnpm
    note: One line for each mismatch, in the error and in the warning.
  - text: "WARN  Issues with peer dependencies found"
    package: pnpm
    note: The install continues.
  - text: 'warning " > ${dependent}@${version}" has incorrect peer dependency "${package}@${range}".'
    package: yarn
    note: "yarn 1. The install continues."
  - text: 'warning " > ${dependent}@${version}" has unmet peer dependency "${package}@${range}".'
    package: yarn
    note: "yarn 1. The package is not installed at all. The install continues."
fixes:
  - kind: realign-dependencies
    when: The conflict is between `ember-qunit` and `@ember/test-helpers`
    packages:
      "ember-qunit": "^9.2.1"
      "@ember/test-helpers": "^5.8.1"
  - kind: change-code
    when: The conflict is in another package
    steps: |
      Upgrade the package on the line above the `✕` to a version that allows what the app has. Turning `strictPeerDependencies` off only hides the mismatch.
related:
  - npm-eresolve-peer-dependency
  - ember-qunit-unmet-peer-dependencies
---

The app has a version of a package that another package does not support. Take these warnings seriously when they name `ember-source`, `@ember/test-helpers` or `ember-qunit`: these packages use each other's internals, and a mismatch often breaks the build.
