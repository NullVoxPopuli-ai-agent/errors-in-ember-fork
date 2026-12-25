---
title: "A component got two templates"
stage: build
messages:
  - text: "Cannot call `setComponentTemplate` on `${object}`"
    package: "ember-source"
    versions: ">=3.13.0"
  - text: "Cannot call `setComponentTemplate` multiple times on the same class (`${object}`)"
    package: "ember-source"
    versions: ">=3.13.0"
fixes:
  - kind: change-code
    steps: |
      Keep one of the two. Delete the `.hbs` file when the `.gjs` file has a `<template>`. If one component extends another, give the child its own class and template, and do not export the parent again under a new name.
---

Each class can have one template. This often happens in the middle of a move from `.hbs` to `.gjs`, when both files are still there.
