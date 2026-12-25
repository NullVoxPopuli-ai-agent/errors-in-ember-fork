---
title: "An addon has a build plugin for an old version of Broccoli"
stage: build
messages:
  - text: "WatcherAdapter's first argument must be an array of SourceNodeWrapper nodes"
    package: "broccoli"
    versions: ">=3.0.0"
  - text: "Invalid Broccoli2 node detected, falling back to broccoli-builder. Broccoli error:"
    package: "ember-cli"
    versions: ">=3.5.0 <6.3.0"
    note: "A warning. The next lines name the plugin."
fixes:
  - kind: migrate-off-addon
    when: "You use `ember-browserify`"
    package: "ember-browserify"
    replacement: "ember-auto-import"
    steps: |
      Remove the `npm:` prefix from the imports: `import moment from "npm:moment"` becomes `import moment from "moment"`.
  - kind: upgrade-addon
    when: "You use ember-cli 3.15.0 or 3.15.1"
    package: "ember-cli"
    version: ">=3.15.2"
  - kind: change-config
    when: "Another addon causes it"
    steps: |
      Read the lines after the message for the name of the plugin, and update or replace the addon that has it.
links:
  - title: "ember-cli/ember-cli issue 8980"
    url: https://github.com/ember-cli/ember-cli/issues/8980
  - title: "ember-cli/ember-cli issue 9339"
    url: https://github.com/ember-cli/ember-cli/issues/9339
  - title: "ember-cli/ember-cli issue 8198"
    url: https://github.com/ember-cli/ember-cli/issues/8198
---

Old plugins have the methods `.read` and `.rebuild`. Broccoli 2 and newer want plugins that extend `broccoli-plugin`. For a while, ember-cli used an old builder when it found an old plugin.
