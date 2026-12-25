---
title: "`function() {}.property()` and `.observes()` were removed"
stage: runtime
messages:
  - text: "Function prototype extensions have been deprecated, please migrate from function(){}.property('bar') to computed('bar', function() {})."
    package: "ember-source"
    versions: ">=3.11.0 <4.0.0"
    note: "A deprecation warning, with the id `function-prototype-extensions.property`."
  - text: "Function prototype extensions have been deprecated, please migrate from function(){}.observes('foo') to observer('foo', function() {})."
    package: "ember-source"
    versions: ">=3.11.0 <4.0.0"
    note: "A deprecation warning, with the id `function-prototype-extensions.observes`."
  - text: "Function prototype extensions have been deprecated, please migrate from function(){}.on('foo') to on('foo', function() {})."
    package: "ember-source"
    versions: ">=3.11.0 <4.0.0"
    note: "A deprecation warning, with the id `function-prototype-extensions.on`."
  - text: "(intermediate value).property is not a function"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "The text of the browser on ember-source 4 or newer."
fixes:
  - kind: change-code
    steps: |
      Use a getter with tracked state.

      ```diff
      -fullName: function () {
      -  return `${this.get("first")} ${this.get("last")}`;
      -}.property("first", "last"),
      +get fullName() {
      +  return `${this.first} ${this.last}`;
      +}
      ```
  - kind: change-code
    when: "An addon does this"
    steps: |
      The addon was last changed before 2015. Replace it.
reproductions:
  - title: "(intermediate value).property is not a function"
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        export const name = function () {}.property("first");

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: "Function prototype extensions have been deprecated, please migrate from…"
    packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        export function initialize() {
          return function () {}.property('first');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: function-prototype-extensions-property"
    url: https://deprecations.emberjs.com/id/function-prototype-extensions-property
  - title: "Deprecation guide: function-prototype-extensions-observes"
    url: https://deprecations.emberjs.com/id/function-prototype-extensions-observes
  - title: "Deprecation guide: function-prototype-extensions-on"
    url: https://deprecations.emberjs.com/id/function-prototype-extensions-on
---

Ember used to add `property`, `observes` and `on` to every function. ember-source 3.11 deprecated that, and 4.0 removed it.
