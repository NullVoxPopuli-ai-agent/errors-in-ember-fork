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
reproductions:
  - title: ERR_PNPM_PEER_DEP_ISSUES
    packages:
      pnpm: "10.28.0"
      ember-source: "7.5.0"
      ember-qunit: "9.3.0"
      "@ember/test-helpers": "2.9.6"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "ember-source": "7.5.0",
            "ember-qunit": "9.3.0",
            "@ember/test-helpers": "2.9.6"
          }
        }
    run: "npx --yes pnpm@10.28.0 install --strict-peer-dependencies"
  - title: Issues with peer dependencies found
    packages:
      "@ember/test-helpers": "5.8.1"
      ember-source: "4.12.4"
      ember-cli: "4.12.3"
    project: |
      pnpm dlx ember-cli@4.12.3 new my-app --skip-npm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@4.12.4 ember-cli@4.12.3
    run: "pnpm add --save-dev @ember/test-helpers@5.8.1"
  - title: has incorrect peer dependency
    packages:
      yarn: "1.22.22"
      ember-source: "7.5.0"
      ember-qunit: "9.3.0"
      "@ember/test-helpers": "2.9.6"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "ember-source": "7.5.0",
            "ember-qunit": "9.3.0",
            "@ember/test-helpers": "2.9.6"
          }
        }
    run: "npx --yes yarn@1.22.22 install"
related:
  - npm-eresolve-peer-dependency
  - ember-qunit-unmet-peer-dependencies
---

The app has a version of a package that another package does not support. Take these warnings seriously when they name `ember-source`, `@ember/test-helpers` or `ember-qunit`: these packages use each other's internals, and a mismatch often breaks the build.
