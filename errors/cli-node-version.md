---
title: "ember-cli does not support this version of Node"
stage: install
messages:
  - text: "Node ${version} is no longer supported by Ember CLI. Please update to a more recent version of Node"
    package: "ember-cli"
    versions: ">=1.13.15 <2.10.0"
    note: "A deprecation warning."
  - text: 'Node ${version} is no longer supported by Ember CLI. We recommend that you use the most-recent "Active LTS" version of Node.js.'
    package: "ember-cli"
    versions: ">=2.10.0 <2.16.0"
    note: "A deprecation warning."
  - text: 'Node ${version} is no longer supported by Ember CLI. We recommend that you use the most-recent "Active LTS" version of Node.js. See https://git.io/v7S5n for details.'
    package: "ember-cli"
    versions: ">=2.16.0 <4.5.0"
    note: "A deprecation warning."
  - text: 'Node ${version} is no longer supported by Ember CLI. We recommend that you use the most-recent "Active LTS" version of Node.js. See https://github.com/ember-cli/ember-cli/blob/master/docs/node-support.md for details.'
    package: "ember-cli"
    versions: ">=4.5.0 <4.6.0"
    note: "A deprecation warning."
  - text: 'Node ${version} is no longer supported by Ember CLI v${emberCLIVersion}. See "https://github.com/ember-cli/ember-cli/blob/master/docs/node-support.md" to find out which version of Node is best to use.'
    package: "ember-cli"
    versions: ">=4.6.0 <5.3.0"
    note: "A deprecation warning."
  - text: 'Node ${version} is not tested against Ember CLI on your platform. We recommend that you use the most-recent "Active LTS" version of Node.js.'
    package: "ember-cli"
    versions: ">=2.10.0 <2.16.0"
    note: "A warning."
  - text: 'Node ${version} is not tested against Ember CLI on your platform. We recommend that you use the most-recent "Active LTS" version of Node.js. See https://git.io/v7S5n for details.'
    package: "ember-cli"
    versions: ">=2.16.0 <4.5.0"
    note: "A warning."
  - text: 'Node ${version} is not tested against Ember CLI on your platform. We recommend that you use the most-recent "Active LTS" version of Node.js. See https://github.com/ember-cli/ember-cli/blob/master/docs/node-support.md for details.'
    package: "ember-cli"
    versions: ">=4.5.0 <4.6.0"
    note: "A warning."
  - text: 'Ember CLI v${emberCLIVersion} is not tested against Node ${version}. See "https://github.com/ember-cli/ember-cli/blob/master/docs/node-support.md" to find out which version of Node is best to use.'
    package: "ember-cli"
    versions: ">=4.6.0 <5.3.0"
    note: "A warning."
  - text: "WARNING: Node ${version} has currently not been tested against Ember CLI and may result in unexpected behaviour."
    package: "ember-cli"
    versions: ">=2.3.0 <2.6.0"
    note: "A warning."
  - text: "Node ${version} has currently not been tested against Ember CLI and may result in unexpected behaviour."
    package: "ember-cli"
    versions: ">=2.6.0 <2.10.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Use a version of Node that is in long-term support. `engines.node` in `node_modules/ember-cli/package.json` has the range.

      ```sh
      node --version
      npm view ember-cli@<your-version> engines
      ```

      "Not tested" is only a warning, and a newer Node mostly works. "No longer supported" means that Node is too old.
reproductions:
  - packages:
      ember-cli: "3.28.6"
    project: |
      mkdir work
      cd work
    run: npx -y ember-cli@3.28.6 new my-app --skip-git --skip-npm
links:
  - title: "Node support in ember-cli"
    url: https://github.com/ember-cli/ember-cli/blob/master/docs/node-support.md
---

ember-cli drops a version of Node some time after its end of life.
