---
title: "`ember new` does not know the version of npm"
stage: install
messages:
  - text: "Invalid Version: undefined"
    package: "ember-cli"
    versions: "<3.8.1"
fixes:
  - kind: upgrade-addon
    package: "ember-cli"
    version: ">=3.8.1"
    steps: |
      Update the copy that runs `ember new`: `npm install --global ember-cli`, or use `npx ember-cli new my-app`.
  - kind: change-config
    when: "You can't update"
    steps: |
      Run `ember new my-app --skip-npm`, and then `npm install` in the new folder.
links:
  - title: "ember-cli/ember-cli issue 8458"
    url: https://github.com/ember-cli/ember-cli/issues/8458
  - title: "emberjs/ember.js issue 17681"
    url: https://github.com/emberjs/ember.js/issues/17681
---

ember-cli compared the version of npm before it had read it.
