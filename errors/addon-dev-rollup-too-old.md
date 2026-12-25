---
title: "`@embroider/addon-dev` needs Rollup 4"
stage: build
messages:
  - text: 'Cannot call "addWatchFile" after the build has finished.'
    package: "rollup"
    note: "With the plugin `copy-assets` of `@embroider/addon-dev` 5."
fixes:
  - kind: realign-dependencies
    packages:
      "@embroider/addon-dev": ">=5.0.0"
      "rollup": "^4.6.0"
    steps: |
      Check the other Rollup plugins of the addon too, because some of them also need a new version for Rollup 4.
affects:
  - packages:
      "@embroider/addon-dev": "*"
      "rollup": "<4.6.0"
links:
  - title: "embroider-build/embroider issue 2081"
    url: https://github.com/embroider-build/embroider/issues/2081
---

`@embroider/addon-dev` 5 has `rollup` `^4.6.0` as a peer dependency. With Rollup 3, its plugins call functions at a moment when Rollup does not allow them.
