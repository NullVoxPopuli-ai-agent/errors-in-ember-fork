---
title: "`app.import` can't import a file"
stage: build
messages:
  - text: "You must pass a file path (without glob pattern) to `app.import`.  path was: `${assetPath}`"
    package: "ember-cli"
    versions: ">=0.0.47"
  - text: "You must pass a file to `app.import`. For directories specify them to the constructor under the `trees` option."
    package: "ember-cli"
    versions: ">=0.0.47"
  - text: "You must pass either `vendor` or `test` for options.type in your call to `app.import` for file: ${basename}"
    package: "ember-cli"
    versions: ">=0.1.15"
  - text: "Highlander error while importing ${assetPath}. You may not import an AMD transformed asset at different module names."
    package: "ember-cli"
    versions: ">=2.12.0"
  - text: "while importing ${assetPath}: amd transformation requires an `as` argument that specifies the desired module name"
    package: "ember-cli"
    versions: ">=2.9.0 <3.15.2"
  - text: "You must pass an array of transformations for `using` option"
    package: "ember-cli"
    versions: ">=2.16.0"
  - text: "while importing ${assetPath}: each entry in the `using` list must have a `transformation` name"
    package: "ember-cli"
    versions: ">=2.9.0"
  - text: "while import ${assetPath}: found an unknown transformation name ${transformName}. Available transformNames are: ${availableTransformNames}"
    package: "ember-cli"
    versions: ">=2.16.0"
  - text: "while importing ${assetPath}: unknown transformation `${transformation}`"
    package: "ember-cli"
    versions: ">=2.9.0 <2.16.0"
fixes:
  - kind: change-config
    when: "The file is JavaScript"
    steps: |
      Import it as a module, and remove `app.import`. Vite does it by itself, and a classic build needs `ember-auto-import`.

      ```js
      import Chart from "chart.js/auto";
      ```
  - kind: change-config
    when: "You need `app.import`"
    steps: |
      Pass one file and valid options.

      ```js
      app.import("node_modules/old-lib/dist/old-lib.js", {
        using: [{ transformation: "amd", as: "old-lib" }],
      });
      ```
---

`app.import` adds a file to `vendor.js`. It is older than npm support in Ember, and most uses of it are not needed anymore.
