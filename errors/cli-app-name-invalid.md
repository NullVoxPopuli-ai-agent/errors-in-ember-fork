---
title: "ember-cli does not accept the name"
stage: install
messages:
  - text: "We currently do not support a name of `${packageName}`."
    package: "ember-cli"
    versions: ">=0.0.47"
  - text: "Directory '${directoryName}' already exists."
    package: "ember-cli"
    versions: ">=0.0.47"
  - text: "The `ember addon` command requires a name to be specified. For more details, run `ember help`."
    package: "ember-cli"
    versions: ">=4.12.0"
  - text: 'You specified "${entityName}", but in order to prevent clashes with current or future HTML element names, you must include a hyphen in the component name.'
    package: "ember-cli"
    versions: ">=0.2.7 <2.4.3"
fixes:
  - kind: change-config
    steps: |
      Do not use `test`, `ember`, `ember-cli`, `app`, `addon`, `application`, `vendor`, `public`, a name with a dot, or a name that starts with a number. For a folder that exists, run `ember init` in it.
reproductions:
  - packages:
      ember-cli: "7.5.0"
    project: |
      mkdir work
      cd work
    run: npx -y ember-cli@7.5.0 new test --skip-git --skip-npm
---

The name becomes the first part of every import in the app, so it can't be the same as another module.
