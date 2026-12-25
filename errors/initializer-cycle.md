---
title: "Initializers wait for each other"
stage: boot
messages:
  - text: "cycle detected: ${value} <- ${value}"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "cycle detected: ${value} <- ${key} <- ${value}"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "cycle detected: ${value}"
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Follow the names in the message, and remove one `before` or `after` in the loop.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/app.js: |
        import Application from "@ember/application";

        export default class App extends Application {
          modules = {
            ...import.meta.glob("./router.*", { eager: true }),
            ...import.meta.glob("./templates/**/*", { eager: true }),
          };
        }

        App.initializer({ name: "one", after: "two", initialize() {} });
        App.initializer({ name: "two", after: "one", initialize() {} });
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Initializer A runs after B, and B runs after A. Neither can be first.
