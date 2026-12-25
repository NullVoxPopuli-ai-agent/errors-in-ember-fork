---
title: "Array prototype extensions were removed in ember-source 6"
stage: runtime
messages:
  - text: "The API deprecated by deprecate-array-prototype-extensions was removed in ember-source 6.0.0. The message was: Array prototype extensions are deprecated. Follow the deprecation guide for migration instructions, and set EmberENV.EXTEND_PROTOTYPES to false in your config/environment.js. Please see https://deprecations.emberjs.com/id/deprecate-array-prototype-extensions for more details."
    package: "ember-source"
    versions: ">=6.0.0 <6.7.0"
    note: "An error."
  - text: "Array prototype extensions are deprecated. Follow the deprecation guide for migration instructions, and set EmberENV.EXTEND_PROTOTYPES to false in your config/environment.js"
    package: "ember-source"
    versions: ">=5.10.0 <6.0.0"
    note: "A deprecation warning, with the id `deprecate-array-prototype-extensions`."
  - text: "${object}.mapBy is not a function"
    package: "ember-source"
    versions: ">=6.0.0"
    note: "A plain `TypeError` from the browser. The same happens with `filterBy`, `findBy`, `sortBy`, `uniqBy`, `pushObject`, `removeObject`, `toArray`, `firstObject` and the rest."
fixes:
  - kind: change-config
    when: "The error comes at boot"
    steps: |
      Turn the extensions off in `config/environment.js`. The value must be `false`. An object such as `{ Date: false }` leaves the array extensions on.

      ```js
      EmberENV: {
        EXTEND_PROTOTYPES: false,
      }
      ```
  - kind: change-code
    when: "Your code calls the methods"
    steps: |
      Use native array methods.

      ```diff
      -items.mapBy("name");
      -items.filterBy("isActive", true);
      -items.firstObject;
      +items.map((item) => item.name);
      +items.filter((item) => item.isActive === true);
      +items[0];
      ```

      For an array that the page has to follow, use `trackedArray` from `@ember/reactive/collections`.
  - kind: install-polyfill
    when: "There is too much code to change at once"
    package: "@nullvoxpopuli/legacy-prototype-extensions"
    url: "https://github.com/NullVoxPopuli/legacy-prototype-extensions"
    steps: |
      This brings the methods back on native arrays, so that you can upgrade first and change the calls later. Its README has the setup.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        export const names = [{ name: "Ada" }].mapBy("name");

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - ember-array-a-deprecated
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-array-prototype-extensions
---

Ember used to add its own methods to every native array. ember-source 5.10 deprecated that, and 6.0 removed it.
