---
title: "`renderComponent` does not exist in ember-source older than 6.8"
stage: runtime
messages:
  - text: "Could not find module `@ember/renderer` imported from `${module}`"
    package: "loader.js"
    note: "Classic builds with ember-cli."
  - text: '"renderComponent" is not exported by "${file}"'
    package: "vite"
    note: "The file is `@ember/renderer` in ember-source."
  - text: "(0 , _renderer.renderComponent) is not a function"
    package: "ember-source"
    versions: "<6.8.0"
    note: "The text of the browser, in a classic build. The module exists, but not this name."
fixes:
  - kind: upgrade-addon
    package: "ember-source"
    version: ">=6.8.0"
  - kind: change-code
    when: "You support older versions"
    steps: |
      Import it only where it exists.

      ```js
      import { dependencySatisfies, importSync, macroCondition } from "@embroider/macros";

      let renderComponent;
      if (macroCondition(dependencySatisfies("ember-source", ">=6.8.0"))) {
        renderComponent = importSync("@ember/renderer").renderComponent;
      }
      ```
affects:
  - packages:
      "ember-source": "<6.8.0"
reproductions:
  - packages:
      ember-source: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import { renderComponent } from '@ember/renderer';

        export function initialize() {
          return renderComponent({}, { into: document.body });
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

`renderComponent` renders a component into any element, without a route. It came with ember-source 6.8. The module `@ember/renderer` is older, so in some versions only the name is missing.
