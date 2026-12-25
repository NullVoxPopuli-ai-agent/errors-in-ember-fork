---
title: "A template was not compiled at build time"
stage: runtime
messages:
  - text: "Attempted to call `precompileTemplate` at runtime, but this API is meant to be used at compile time. You should use `compileTemplate` instead."
    package: "ember-source"
    versions: ">=3.27.0"
  - text: "Attempted to call `compileTemplate` without first loading the runtime template compiler."
    package: "ember-source"
    versions: ">=5.6.0"
fixes:
  - kind: change-config
    when: "The template should be compiled in the build"
    steps: |
      Check the Babel config. An app on Vite needs `babel-plugin-ember-template-compilation` in `babel.config.mjs`. A v1 addon needs `ember-cli-htmlbars` in its `dependencies`, and not in `devDependencies`.
  - kind: change-code
    when: "You compile templates in the browser on purpose"
    steps: |
      Import the compiler first.

      ```js
      import "@ember/template-compiler/runtime";
      ```

      This module exists from ember-source 7.0 on. In classic builds, use `app.import("node_modules/ember-source/dist/ember-template-compiler.js")`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/run.js: |
        import * as compilation from "@ember/template-compilation";

        const { precompileTemplate } = compilation;

        precompileTemplate("Panel", { strictMode: true });
      app/templates/application.gjs: |
        import "../run";

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`hbs` and `<template>` disappear in the build, and Babel replaces them with compiled templates. This message appears when a file skipped that step.
