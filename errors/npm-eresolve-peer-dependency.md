---
title: npm refuses to install because two Ember packages need different versions
stage: install
messages:
  - text: |-
      npm error code ERESOLVE
      npm error ERESOLVE unable to resolve dependency tree
    package: npm
    note: "Seen with npm 10.9.9. The lines after it name the two packages that disagree."
  - text: 'npm error peer ${package}@"${range}" from ${dependent}@${version}'
    package: npm
  - text: |-
      npm error Fix the upstream dependency conflict, or retry
      npm error this command with --force or --legacy-peer-deps
      npm error to accept an incorrect (and potentially broken) dependency resolution.
    package: npm
fixes:
  - kind: realign-dependencies
    when: The conflict is between `ember-qunit` and `@ember/test-helpers`
    packages:
      "ember-qunit": "^9.2.1"
      "@ember/test-helpers": "^5.8.1"
    steps: |
      Delete `node_modules` and install again.
  - kind: upgrade-addon
    when: "The conflict is `@ember/render-modifiers` 2 with `ember-source` 7"
    package: "@ember/render-modifiers"
    version: "^4.0.0"
  - kind: change-code
    when: The conflict is in another package
    steps: |
      Read the output from the bottom up. `peer X from Y` is the rule, and `Found: X` is what the app has. Upgrade `Y` to a version that allows the `X` you have.

      `npm install --legacy-peer-deps` skips the check. The install then succeeds, but the mismatch is still there, and often comes back as a build error.
reproductions:
  - packages:
      npm: "10.9.9"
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
    run: "npx --yes npm@10.9.9 install"
related:
  - pnpm-unmet-peer-dependencies
  - ember-qunit-unmet-peer-dependencies
---

Ember packages list the versions of `ember-source` and `@ember/test-helpers` that they work with as peer dependencies. Since npm 7, an install stops when the app breaks one of those rules. yarn 1 prints a warning, and pnpm 10 does too, unless `strictPeerDependencies` is on.
