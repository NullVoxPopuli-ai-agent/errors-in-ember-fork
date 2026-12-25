---
title: "ember-auto-import can't find itself or `ember-source` in the app"
stage: build
messages:
  - text: "ember-auto-import cannot find itself in the app's package.json"
    package: "ember-auto-import"
    versions: ">=2.0.0"
  - text: "failed to find ember-source in addons of ${name}"
    package: "ember-auto-import"
    versions: ">=2.0.0"
  - text: "ember-auto-import was unable to find any copy of itself that satisfies the app's requested range of ${range}"
    package: "ember-auto-import"
    versions: ">=2.0.0"
  - text: "bug: an old version of ember-auto-import has already taken over. This is unexpected."
    package: "ember-auto-import"
    versions: ">=1.8.0"
fixes:
  - kind: change-config
    steps: |
      List `ember-auto-import` and `ember-source` in the `package.json` of the app, delete `node_modules`, and install again. If an old copy took over, pin it:

      ```yaml
      # pnpm-workspace.yaml
      overrides:
        ember-auto-import: "^2.13.2"
      ```
---

All copies of `ember-auto-import` in the app agree on one that does the work. It has to be a copy that the app itself lists.
