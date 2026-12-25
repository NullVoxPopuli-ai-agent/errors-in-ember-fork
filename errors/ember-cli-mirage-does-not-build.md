---
title: "`ember-cli-mirage` does not build with Vite"
stage: build
messages:
  - text: 'Rolldown failed to resolve import "require" from "${path}/ember-cli-mirage/utils/read-modules.js".'
    package: vite
    note: "Reproduced with ember-cli-mirage 3.0.4 and vite 8.4.6. In a development build, such as the one for `pnpm test`. A production build passes when the app does not import the addon."
  - text: "Directory not found: ${app}/mirage"
    package: broccoli
    note: "`ember-cli-mirage` is installed, but the app has no `mirage/` folder."
fixes:
  - kind: migrate-off-addon
    package: ember-cli-mirage
    replacement: ember-mirage
    steps: |
      Install `ember-mirage` and `miragejs`, and move the config over. Models and factories need explicit imports. ember-upgrade does this in its `ember-cli-mirage` stage.
affects:
  - packages:
      "ember-cli-mirage": "*"
reproductions:
  - title: Without a mirage folder
    packages:
      ember-cli-mirage: "3.0.4"
      miragejs: "0.1.48"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-cli-mirage@3.0.4 miragejs@0.1.48
    run: pnpm vite build
  - title: With a mirage folder
    packages:
      ember-cli-mirage: "3.0.4"
      miragejs: "0.1.48"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-cli-mirage@3.0.4 miragejs@0.1.48
    files:
      mirage/config.js: |
        import { createServer } from 'miragejs';

        export default function (config) {
          return createServer({ ...config, routes() {} });
        }
    run: pnpm vite build --mode development
---

`ember-cli-mirage` finds the files in `mirage/` through the AMD `require` of a classic app. A Vite app has only ES modules, so there is no `require` to import.
