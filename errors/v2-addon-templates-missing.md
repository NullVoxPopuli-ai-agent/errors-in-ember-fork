---
title: The components of a new v2 addon render nothing
stage: test
messages:
  - text: "Element not found when calling `click('${selector}')`."
    package: "@ember/test-helpers"
    note: "The usual cause of this message is a wrong selector or a missing `await`. This entry is for an addon that was just converted, when no component of it renders and the build shows no error."
fixes:
  - kind: change-config
    steps: |
      Add the colocation plugin to the Babel config that Rollup uses, `babel.config.json` or `babel.publish.config.cjs`.

      ```json
      {
        "plugins": [
          "@embroider/addon-dev/template-colocation-plugin",
          ["babel-plugin-ember-template-compilation", { "targetFormat": "hbs", "transforms": [] }]
        ]
      }
      ```

      Keep `addon.hbs()` in `rollup.config.mjs`.
  - kind: change-code
    when: You can convert the templates
    steps: |
      Put the templates in `.gjs` or `.gts` files. They do not need the plugin.
related:
  - macros-in-v2-addon-templates
---

A component with its template in an `.hbs` file next to it needs a plugin that joins the two. ember-cli-htmlbars does this for v1 addons. In a v2 addon, a Babel plugin does it. Newer addon blueprints leave the plugin out, because they expect `.gjs` and `.gts` files.

Without the plugin, the `.hbs` files are ignored. To check, open a component in `dist`: it should have a call to `setComponentTemplate`.
