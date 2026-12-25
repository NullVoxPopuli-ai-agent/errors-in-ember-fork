---
title: "More than one copy of WarpDrive is in the app"
stage: boot
messages:
  - text: "Multiple versions of WarpDrive detected, the application will malfunction."
    package: "ember-data"
    versions: ">=5.6.0"
  - text: |-
      Multiple copies of WarpDrive have been detected. This may be due to a bug in ember-auto-import
        in which test assets get their own copy of some v2-addons. This can cause the application to
        malfunction as each copy will maintain its own separate state.
    package: "ember-data"
    versions: ">=5.6.0"
    note: "A warning."
  - text: "Multiple copies of WarpDrive detected, the application will malfunction."
    package: "ember-data"
    versions: ">=5.6.0"
fixes:
  - kind: realign-dependencies
    packages:
      "@warp-drive/core": "5.9.1"
      "@warp-drive/ember": "5.9.1"
      "@warp-drive/json-api": "5.9.1"
      "@warp-drive/utilities": "5.9.1"
      "ember-data": "5.9.1"
    steps: |
      Give every `@warp-drive/*`, `@ember-data/*` and `ember-data` package the same exact version. These are the newest ones, and an older set works as well. A new app lists `@warp-drive/*` as `~5.8.2`, so adding a newer `ember-data` brings in a second copy.

      `pnpm why @warp-drive/core` must show one version.
  - kind: change-config
    when: "All versions are the same"
    steps: |
      In a classic build, `ember-auto-import` can give the tests a copy of their own. Upgrade it to 2.13.2 or newer, or move to Vite.
---

WarpDrive packages are released together, and share their state through one copy of `@warp-drive/core`.
