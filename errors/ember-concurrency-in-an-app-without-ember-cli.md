---
title: "ember-concurrency 3 or older in an app from ember.nvp"
stage: build
messages:
  - text: '[vite]: Rolldown failed to resolve import "ember-concurrency/helpers/perform" from "${file}".'
    package: "vite"
  - text: "window.require is not a function"
    package: "ember-concurrency"
    versions: ">=2.0.0 <4.0.0"
    note: "A `TypeError` in the browser."
  - text: "(0, import_ember_concurrency.task) is not a function"
    package: "vite"
    note: "A `TypeError` in the browser, with ember-concurrency 1."
fixes:
  - kind: upgrade-addon
    package: "ember-concurrency"
    version: "^5.3.1"
    url: "https://ember-concurrency.com/docs/v4-upgrade"
    steps: |
      Change every task to `task(async () => {})`, and add `"ember-concurrency/async-arrow-task-transform"` to the plugins in `babel.config.js`. Version 4 is not enough, because it imports `ember`, which ember-source 7 does not have.
affects:
  - packages:
      ember-concurrency: "<5.0.0"
      "@nullvoxpopuli/ember-vite": "*"
conflicts:
  - packages:
      ember-concurrency: "<4.0.0"
      "@nullvoxpopuli/ember-vite": "*"
reproductions:
  - title: "The perform helper"
    packages:
      ember-source: "7.5.0"
      ember-concurrency: "3.1.1"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-concurrency@3.1.1
    files:
      app/templates/application.gjs: |
        import Component from "@glimmer/component";
        import perform from "ember-concurrency/helpers/perform";
        import { on } from "@ember/modifier";
        import { task } from "ember-concurrency";

        export default class Application extends Component {
          run = task(async () => {});

          <template><button type="button" {{on "click" (perform this.run)}}>Run</button></template>
        }
    run: pnpm vite build
  - title: "Only task"
    packages:
      ember-source: "7.5.0"
      ember-concurrency: "3.1.1"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 ember-concurrency@3.1.1
    files:
      app/templates/application.gjs: |
        import Component from "@glimmer/component";
        import { on } from "@ember/modifier";
        import { task } from "ember-concurrency";

        export default class Application extends Component {
          run = task(async () => {});

          <template><button type="button" {{on "click" this.run.perform}}>Run</button></template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - ember-nvp-cannot-migrate
  - ember-concurrency-transform-not-found
---

Versions 1 to 3 are v1 addons. ember-cli puts their files together, and an app from ember.nvp has no ember-cli. Vite then finds the file that ember-cli reads, `index.js`, instead of the code for the browser.
