---
title: "An addon imports a package from the app's `node_modules`, and it isn't there"
stage: build
messages:
  - text: "Cannot find module '${package}/package.json' from '${path}'"
    package: "ember-cli"
fixes:
  - kind: realign-dependencies
    packages:
      dom-ruler: "^0.2.5"
    steps: |
      Add the package from the message to the app, with the version that the addon asks for:

      ```shell
      pnpm add --save-dev dom-ruler@0.2.5
      ```
  - kind: migrate-off-addon
    when: "You also move the app to Vite"
    package: "ember-autoresize"
    steps: |
      Look for an addon in the v2 format, or a package without Ember, that does the same.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-autoresize: "1.0.0"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      pnpm add -D ember-source@5.12.0 ember-autoresize@1.0.0 webpack
    run: pnpm ember build
related:
  - cli-app-import-problems
  - embroider-missing-dependency
---

Some v1 addons call `app.import("node_modules/…")` for a package that is their own dependency. npm often puts that package in the `node_modules` of the app, so it works. pnpm keeps it with the addon. An example is ember-autoresize with dom-ruler, and ember-bootstrap reads `bootstrap` in the same way.
