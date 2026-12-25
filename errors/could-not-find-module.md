---
title: "Could not find module `x` imported from `y`"
stage: boot
messages:
  - text: "Could not find module `${name}` imported from `${origin}`"
    package: "loader.js"
    versions: ">=3.1.0"
  - text: "Could not find module ${name}"
    package: "loader.js"
    versions: ">=3.1.0 <3.4.0"
fixes:
  - kind: change-config
    when: "The importing module is in an addon"
    steps: |
      The addon imports something that this version of Ember or of another addon no longer has. Search this site for the name of the missing module, because Ember's own modules have their own entries.
  - kind: change-config
    when: "The missing module is an npm package"
    steps: |
      Add `ember-auto-import` to the package that has the import, or add the package to `dependencies`. In a classic build, only addons and packages that go through `ember-auto-import` exist in the browser.
  - kind: change-code
    when: "The missing module is in your app"
    steps: |
      Check the path. It starts with the name of the app, without the `app` folder: `my-app/utils/format`.
related:
  - attempted-to-resolve-nothing-was-found
---

This comes from `loader.js`, which connects the modules of a classic build in the browser. With Vite, the build itself reports a missing module.
