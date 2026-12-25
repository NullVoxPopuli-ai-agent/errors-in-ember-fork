---
title: "An ember command runs in the wrong folder"
stage: install
messages:
  - text: "You have to be inside an ember-cli project in order to use the ${name} command."
    package: "ember-cli"
    versions: ">=1.13.15 <2.6.0"
  - text: "You have to be inside an ember-cli project to use the ${name} command."
    package: "ember-cli"
    versions: ">=3.13.0"
  - text: "You cannot use the ${name} command inside an ember-cli project."
    package: "ember-cli"
    versions: ">=1.13.15"
  - text: "No project found at or up from: `${pathName}`"
    package: "ember-cli"
    versions: ">=0.0.47"
  - text: "The `ember ${name}` command requires a package.json in current folder with name attribute or a specified name via arguments. For more details, use `ember help`."
    package: "ember-cli"
    versions: ">=1.13.0"
  - text: "The specified command ${commandName} is invalid. For available options, see `ember help`."
    package: "ember-cli"
    versions: ">=0.1.15"
  - text: "Generating an addon in an existing ember-cli project is not supported."
    package: "ember-cli"
    versions: ">=6.7.0"
fixes:
  - kind: change-config
    steps: |
      Go to the folder with the app's `package.json`. `ember-cli` must be in its `devDependencies`. Run `ember new` and `ember addon` outside of a project.

      "The specified command is invalid" also appears when the addon that adds the command, such as `ember-exam` or `ember-try`, is not installed.
reproductions:
  - packages:
      ember-cli: "7.5.0"
    project: |
      mkdir work
      cd work
    run: npx -y ember-cli@7.5.0 serve
---

ember-cli finds its project by looking for a `package.json` that lists `ember-cli`.
