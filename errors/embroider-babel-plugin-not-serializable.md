---
title: "Embroider can't pass a Babel or template plugin to its workers"
stage: build
messages:
  - text: "unable to use this non-serializable babel config in this node process"
    package: "@embroider/core"
    versions: ">=0.40.0"
  - text: "Your build is slower because some babel plugins are non-serializable"
    package: "@embroider/core"
    versions: ">=0.40.0 <3.2.0"
    note: "A warning."
fixes:
  - kind: change-config
    when: "The plugin is in your own config"
    steps: |
      Give plugins by their path, not as a function or an object that is already loaded:

      ```diff
       babel: {
      -  plugins: [require("my-plugin")],
      +  plugins: [require.resolve("my-plugin")],
       },
      ```

      Options of a plugin must be plain data, without functions.
  - kind: migrate-off-addon
    when: "You use `ember-bind-helper`"
    package: "ember-bind-helper"
    steps: |
      Its template plugin caused the report. Use `{{fn}}` instead of `{{bind}}`.
  - kind: change-config
    when: "The plugin comes from an addon that you can't change"
    steps: |
      Set `pluginHints` in the options of `compatBuild`, so that Embroider can find the plugin by its path:

      ```js
      pluginHints: [{ resolve: ["the-addon/lib/its-plugin"] }],
      ```
links:
  - title: "embroider-build/embroider issue 1525"
    url: https://github.com/embroider-build/embroider/issues/1525
  - title: "embroider-build/embroider issue 727"
    url: https://github.com/embroider-build/embroider/issues/727
---

Embroider runs Babel in several processes at once, so it writes the config to disk as JSON. A function can't be written as JSON. Embroider's maintainers do not plan full support for such plugins, and they do not work with Vite.
