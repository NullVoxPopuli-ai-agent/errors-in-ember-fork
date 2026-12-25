---
title: "Array observers were removed"
stage: runtime
messages:
  - text: "Array observers have been deprecated. Added an array observer to ${value}."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `array-observers`."
  - text: "Array observers have been deprecated. Removed an array observer from ${value}."
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `array-observers`."
fixes:
  - kind: change-code
    when: "The observer is yours"
    steps: |
      Use tracked state and a getter.
  - kind: upgrade-addon
    when: "The message names an addon"
    package: "ember-data"
    version: ">=3.28.0"
    steps: |
      Upgrade the addon that adds the observer. Old releases of ember-data, `ember-table` and collection addons used `addArrayObserver`.
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import { A } from '@ember/array';

        export function initialize() {
          A([]).addArrayObserver({}, { willChange() {}, didChange() {} });
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/array-observers
---

`addArrayObserver` made every change of every array slower. ember-source 3.26 deprecated it, and 4.0 removed it.
