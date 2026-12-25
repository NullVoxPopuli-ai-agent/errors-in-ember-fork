---
title: "`router.refresh` is not a function"
stage: runtime
messages:
  - text: "this.router.refresh is not a function"
    package: "ember-source"
    versions: "<4.1.0"
fixes:
  - kind: install-polyfill
    when: "You can't upgrade ember-source yet"
    package: "ember-router-service-refresh-polyfill"
    version: "^1.1.0"
    url: "https://github.com/ember-polyfills/ember-router-service-refresh-polyfill"
    steps: |
      The addon adds the method to the router service. Nothing has to be configured.
  - kind: upgrade-addon
    when: "You can upgrade"
    package: "ember-source"
    version: ">=4.1.0"
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <button type="button" {{on "click" this.refresh}}>Refresh</button>
      app/controllers/application.js: |
        import Controller from '@ember/controller';
        import { inject as service } from '@ember/service';

        export default class ApplicationController extends Controller {
          @service router;

          refresh = () => this.router.refresh();
        }
    run: npx ember serve
    result: Click the button, and look at the browser console.
---

`RouterService.refresh()` runs the `model` hooks of the current routes again. It came with ember-source 4.1. Before that, only a route had `refresh()`.
