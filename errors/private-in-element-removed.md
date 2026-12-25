---
title: "The private `{{-in-element}}` was removed"
stage: build
messages:
  - text: "The use of the private `{{-in-element}}` is deprecated, please refactor to the public `{{in-element}}`. ${sourceInformation}"
    package: "ember-source"
    versions: ">=3.19.0 <4.0.0"
    note: "A deprecation warning, with the id `glimmer.private-in-element`."
fixes:
  - kind: change-code
    when: "The template is yours"
    steps: |
      ```diff
      -{{#-in-element this.target}}
      +{{#in-element this.target}}
      ```

      The public helper replaces what is in the target. Pass `insertBefore=null` to append instead.
  - kind: upgrade-addon
    when: "The template is in an addon"
    package: "ember-wormhole"
    version: ">=0.6.0"
    steps: |
      Upgrade the addon that renders into another element, such as a modal, tooltip or dropdown addon.
  - kind: install-polyfill
    when: "You need one template for ember-source 3.19 and older too"
    package: "ember-in-element-polyfill"
    url: "https://github.com/ember-polyfills/ember-in-element-polyfill"
    steps: |
      Install it, and write `{{#in-element}}` in every version. It compiles to the private name where the public one does not exist.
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
        {{#-in-element this.body insertBefore=null}}Hello{{/-in-element}}
      app/controllers/application.js: |
        import Controller from '@ember/controller';

        export default class ApplicationController extends Controller {
          body = document.body;
        }
    run: npx ember serve
    result: Open the page, and look at the terminal.
---

`{{in-element}}` became public in ember-source 3.20. The private name was removed in 4.0.
