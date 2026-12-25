---
title: "`ember-cli-mirage` does not build with Vite"
stage: build
messages:
  - text: 'Rolldown failed to resolve import "require" from "${path}/ember-cli-mirage/utils/read-modules.js".'
    package: vite
    note: "Reproduced with ember-cli-mirage 3.0.4 and vite 8.4.6."
  - text: "Directory not found: ${app}/mirage"
    package: broccoli
    note: "`ember-cli-mirage` is installed, but the app has no `mirage/` folder."
fixes:
  - kind: migrate-off-addon
    package: ember-cli-mirage
    replacement: ember-mirage
    steps: |
      Install `ember-mirage` and `miragejs`, and move the config over. Models and factories need explicit imports. ember-upgrade does this in its `ember-cli-mirage` stage.
---

`ember-cli-mirage` finds the files in `mirage/` through the AMD `require` of a classic app. A Vite app has only ES modules, so there is no `require` to import.
