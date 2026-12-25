---
title: "`ember-template-imports` needs newer packages"
stage: build
messages:
  - text: "ember-template-imports requires ember-source 3.25.0 or higher"
    package: "ember-template-imports"
    versions: ">=1.0.0 <2.0.0"
  - text: "ember-template-imports requires ember-cli-htmlbars 5.4.0 or higher as a peer dependency"
    package: "ember-template-imports"
    versions: ">=1.0.0 <2.0.0"
  - text: "ember-template-imports requires ember-source 3.27.0 or higher"
    package: "ember-template-imports"
    versions: ">=2.0.0 <4.0.0"
  - text: |-
      ember-template-imports requires
      	${errors}
    package: "ember-template-imports"
    versions: ">=4.0.0"
  - text: "ember-template-imports currently does not support passing arguments to <template>"
    package: "ember-template-imports"
    versions: ">=1.0.0 <1.1.0"
  - text: "embedded template preprocessing currently does not support passing arguments, found args in: ${relativePath}"
    package: "ember-template-imports"
    versions: ">=2.0.0 <4.1.0"
fixes:
  - kind: realign-dependencies
    packages:
      "ember-template-imports": "^4.4.0"
      "ember-source": ">=3.28.0"
      "ember-cli-htmlbars": "^6.3.0"
    steps: |
      The message lists the packages that are too old. `ember-cli-htmlbars` 7 is needed with ember-source 7.
  - kind: change-config
    when: "You are on Vite"
    steps: |
      Remove `ember-template-imports` from the app. `ember()` from `@embroider/vite` handles `.gjs` and `.gts`.
conflicts:
  - packages:
      ember-template-imports: ">=1.0.0 <2.0.0"
      ember-source: "<3.25.0"
  - packages:
      ember-template-imports: ">=2.0.0 <4.0.0"
      ember-source: "<3.27.0"
reproductions:
  - packages:
      ember-source: "2.18.2"
      ember-template-imports: "4.4.0"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2
      npm install --legacy-peer-deps
    run: |
      npm install --legacy-peer-deps --save-dev ember-template-imports@4.4.0
      npx ember build --environment=development
---

This addon lets a classic build read `<template>` tags.
