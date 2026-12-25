---
title: "An addon wants only one version of a package in the app"
stage: build
messages:
  - text: "[ember-cli-version-checker] This project requires a single implementation version of the npm package `${name}`, but there're multiple. Please resolve `${name}` to same version:"
    package: "ember-cli-version-checker"
    versions: ">=4.1.0"
  - text: "[ember-cli-version-checker]'s forProject must be provided an ember-cli project class"
    package: "ember-cli-version-checker"
    versions: ">=4.1.0"
  - text: "[ember-cli-version-checker]'s forProject must be provided an project instance whos addons have been initialized. This is typically outside the addon's init"
    package: "ember-cli-version-checker"
    versions: ">=4.1.0 <5.1.0"
  - text: "[ember-cli-version-checker]'s forProject must be provided an project instance who's addons have been initialized. This is typically outside the addon's init"
    package: "ember-cli-version-checker"
    versions: ">=5.1.0"
  - text: "You must provide an Addon, EmberApp/EmberAddon, or Project to check dependencies against"
    package: "ember-cli-version-checker"
    versions: ">=2.1.2"
fixes:
  - kind: change-config
    steps: |
      Use the package from the message, then install again. `pnpm why <the-package>` shows who brings the other version.
reproductions:
  - packages:
      ember-cli-version-checker: "5.1.2"
    project: |
      mkdir work
      cd work
    files:
      package.json: |
        { "name": "repro" }
      check.js: |
        const VersionChecker = require('ember-cli-version-checker');

        VersionChecker.forProject({}).check({ 'ember-source': '*' });
    run: |
      npm install ember-cli-version-checker@5.1.2
      node check.js
---

Some packages keep state that all of the app must share. An addon can ask `ember-cli-version-checker` to make sure of that.
