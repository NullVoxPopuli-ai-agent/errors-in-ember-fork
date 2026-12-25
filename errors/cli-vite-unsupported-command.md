---
title: "An ember command does not work in a Vite project"
stage: build
messages:
  - text: "The `--watch` option to `ember build` is not supported in Vite-based projects. Please use `vite dev` instead."
    package: "ember-cli"
    versions: ">=6.8.0"
  - text: "The `--watcher` option to `ember build` is not supported in Vite-based projects. Please use `vite dev` instead."
    package: "ember-cli"
    versions: ">=6.8.0"
  - text: "The `--dummy` option to `ember destroy` is not supported in Vite-based projects."
    package: "ember-cli"
    versions: ">=6.8.0"
  - text: "The `--dummy` option to `ember generate` is not supported in Vite-based projects."
    package: "ember-cli"
    versions: ">=6.8.0"
  - text: "The `serve` command is not supported in Vite-based projects. Please use the `start` script from package.json."
    package: "ember-cli"
    versions: ">=6.8.0"
  - text: "The `--output-path` option to `ember test` is not supported in Vite-based projects."
    package: "ember-cli"
    versions: ">=6.8.0"
  - text: "The `--server` option to `ember test` is not supported in Vite-based projects. Please use the `start` script from package.json and visit `/tests` in the browser."
    package: "ember-cli"
    versions: ">=6.8.0"
  - text: "Don't use `--embroider` option. Use `-b @ember/app-blueprint` instead."
    package: "ember-cli"
    versions: ">=6.8.0"
    note: "A deprecation warning."
  - text: "Don't use `--embroider` option. Generating a new project will use the latest Vite-based embroider by default."
    package: "ember-cli"
    versions: ">=6.8.0"
    note: "A deprecation warning."
fixes:
  - kind: change-config
    steps: |
      | Instead of | Use |
      | --- | --- |
      | `ember serve` | `npm start`, or `npx vite` |
      | `ember build --watch` | `npx vite` |
      | `ember build` | `npx vite build` |
      | `ember test --server` | `npm start`, and open `/tests` |
      | `ember test --output-path` | `npx vite build --mode development`, then `ember test --path dist` |
      | `ember new --embroider` | `ember new` |
---

In these projects, Vite serves and builds the app. ember-cli only runs generators and tests.
