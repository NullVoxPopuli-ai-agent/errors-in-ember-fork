---
title: "An old build plugin extends a newer `broccoli-plugin`"
stage: build
messages:
  - text: "Class constructor Plugin cannot be invoked without 'new'"
    package: "broccoli-plugin"
fixes:
  - kind: change-config
    steps: |
      Update all packages of the blueprint together, not only `ember-cli`:

      ```sh
      pnpm dlx ember-cli-update --to 4.12
      ```

      Use the version that you want to go to.
  - kind: change-config
    when: "It still fails"
    steps: |
      The stack trace names the package that has the old plugin. Update the addon that brings it.
affects:
  - packages:
      "ember-cli": "*"
related:
  - broccoli-old-read-rebuild-plugin
links:
  - title: "ember-cli/ember-cli issue 10958"
    url: https://github.com/ember-cli/ember-cli/issues/10958
---

`Plugin` is a native class in new versions of `broccoli-plugin`. Code that was compiled to old JavaScript calls it like a function, which native classes do not allow. This happens when ember-cli moves to a new version and the addons beside it do not.
