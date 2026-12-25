---
title: "`ember-cli-htmlbars` 7 needs Ember 4 or newer"
stage: install
messages:
  - text: 'peer ember-source@">= 4.0.0" from ember-cli-htmlbars@${version}'
    package: npm
    note: "Part of an `ERESOLVE` error."
fixes:
  - kind: upgrade-addon
    when: The app is on Ember 3
    package: ember-cli-htmlbars
    version: "^6.3.0"
    steps: |
      6.3.0 is the last version that lists no such limit. An Ember 3.28 app built and passed its tests with it.
  - kind: realign-dependencies
    when: You can upgrade Ember
    packages:
      "ember-source": ">=4.0.0"
      "ember-cli-htmlbars": "^7.0.1"
affects:
  - packages:
      "ember-source": "<4.0.0"
conflicts:
  - packages:
      ember-cli-htmlbars: ">=7.0.0"
      ember-source: "<4.0.0"
    note: "The install stops at this unless you use `--legacy-peer-deps`."
reproductions:
  - packages:
      ember-cli-htmlbars: "7.0.1"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-source@3.28.12
    run: npm install --save-dev ember-cli-htmlbars@7.0.1
related:
  - npm-eresolve-peer-dependency
---

`ember-cli-htmlbars` 7.0.0 added `ember-source` as a peer dependency, and also needs Node 20.

A small Ember 3.28 app still built and passed its tests after `npm install --legacy-peer-deps`. The package does not support that, so use it only as a short step on the way to Ember 4.
