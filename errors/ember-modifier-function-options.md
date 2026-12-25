---
title: "A function-based modifier is `eager`"
stage: runtime
messages:
  - text: "ember-modifier (for ${fn} at ${stack}): creating a function-based modifier without options is deprecated and will be removed at v4.0"
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-modifier.function-based-options`."
  - text: "ember-modifier (for ${fn} at ${stack}): creating a function-based modifier with `{ eager: true }` is deprecated and will be removed at v4.0"
    package: "ember-modifier"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-modifier.function-based-options`."
fixes:
  - kind: change-code
    steps: |
      Use version 4 of `ember-modifier`, and remove the option.

      ```diff
      -modifier((element, [value]) => {}, { eager: true });
      +modifier((element, [value]) => {});
      ```

      Read each argument that should run the modifier again.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-modifier: "3.2.7"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.ember-modifier=3.2.7
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <input {{focus}} />
      app/modifiers/focus.js: |
        import { modifier } from 'ember-modifier';

        export default modifier((element) => element.focus());
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

With `eager: true`, a modifier ran again for every argument, used or not. Version 4 runs it only for the arguments that it reads.
