---
title: "Code used the DOM while rendering on the server"
stage: runtime
messages:
  - text: "Accessing `this.element` is not allowed in non-interactive environments (such as FastBoot)."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "You tried to append to a selector string (${selector}) in an environment without a DOM"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to append to a non-Element (${selector}) in an environment without a DOM"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "cannot call `matches` in fastboot mode"
    package: "ember-source"
    versions: ">=3.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "EventDispatcher should never be setup in fastboot mode. Please report this as an Ember bug."
    package: "ember-source"
    versions: ">=3.27.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Move the code to a modifier. Modifiers do not run on the server.

      ```gjs
      import { modifier } from "ember-modifier";

      const autofocus = modifier((element) => element.focus());

      <template><input {{autofocus}} /></template>
      ```
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli-fastboot: "4.1.5"
      fastboot: "4.1.5"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli-fastboot=4.1.5
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <Panel />
      app/components/panel.js: |
        import Component from '@ember/component';

        export default class Panel extends Component {
          init() {
            super.init(...arguments);
            this.element;
          }
        }
    run: npx ember serve
    result: Open the page, and look at the terminal.
awaiting:
  - release: "FastBoot 7, a rewrite that renders with a DOM"
    checked: "2026-12-25"
    note: |
      It gives the server a `document` and a `window`, and runs modifiers there. The pull request is a draft, and a breaking change.
    pulls:
      - title: "FastBoot 7: render with a DOM, for classic and Vite apps"
        url: https://github.com/ember-fastboot/ember-cli-fastboot/pull/990
---

Server-side rendering has no real page. Hooks such as `init` and `didReceiveAttrs` run there too.
