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
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import { setComponentTemplate } from "@ember/component";

        class Panel {}

        const template = {};
        setComponentTemplate(template, Panel);
        setComponentTemplate(template, Panel);

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Each class can have one template. This often happens in the middle of a move from `.hbs` to `.gjs`, when both files are still there.
