---
title: "Babel's class plugins do not have the same `loose` setting"
stage: build
messages:
  - text: "'loose' mode configuration must be the same for @babel/plugin-proposal-class-properties, @babel/plugin-proposal-private-methods and @babel/plugin-proposal-private-property-in-object (when they are enabled)."
    package: "@babel/helper-create-class-features-plugin"
    note: "Older versions."
  - text: "'loose' mode configuration must be the same for @babel/plugin-transform-class-properties, @babel/plugin-transform-private-methods and @babel/plugin-transform-private-property-in-object (when they are enabled)."
    package: "@babel/helper-create-class-features-plugin"
    note: "Newer versions, such as 7.29."
  - text: 'The "loose" option must be the same for @babel/plugin-transform-class-properties, @babel/plugin-transform-private-methods and @babel/plugin-transform-private-property-in-object (when they are enabled): you can silence this warning by explicitly adding'
    package: "@babel/core"
    note: "A warning. The build goes on."
fixes:
  - kind: change-config
    steps: |
      Remove your own copies of the class plugins from the `babel` options in `ember-cli-build.js` or from the Babel config. `ember-cli-babel` adds them itself. If you need one, give all three the same `loose` value.
  - kind: upgrade-addon
    when: "You did not add any of these plugins"
    package: "ember-cli-babel"
    version: "^7.26.10"
affects:
  - packages:
      "ember-cli": "*"
related:
  - ember-cli-babel-duplicate-plugin
  - decorator-initializer-not-transformed
links:
  - title: "embroider-build/embroider issue 1037"
    url: https://github.com/embroider-build/embroider/issues/1037
---

The three plugins change the same classes, so Babel wants one setting for all. ember-cli-babel 7.26.10 sets `loose` on all of them.
