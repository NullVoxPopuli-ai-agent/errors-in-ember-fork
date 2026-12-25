---
title: "ember-cli can't place a lazy engine"
stage: build
messages:
  - text: "[ember-cli] Could not find a common host for: `${pkgInfoForLazyEngineName}` (located at `${realPath}`)"
    package: "ember-cli"
    versions: ">=3.28.0"
  - text: "[ember-cli] Could not find an LCA host for: `${engineInstanceName}` (located at `${root}`)"
    package: "ember-cli"
    versions: ">=3.28.0"
  - text: "[ember-cli] `${pkgInfoToStartAtName}` is not a bundle host; `getBundledPackageInfos` should only be used to find bundled package infos for a project or lazy engine"
    package: "ember-cli"
    versions: ">=3.28.0"
  - text: "[ember-cli] `findLCAHost` should only be used for engines; `${engineInstanceName}` is not an engine"
    package: "ember-cli"
    versions: ">=3.28.0"
  - text: "[ember-cli] `${packageInfoForLazyEngineName}` is not an engine; `getHostAddonInfo` should only be used to find host information about engines"
    package: "ember-cli"
    versions: ">=3.28.0"
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli": "^6.0.0"
      "ember-engines": "^0.14.0"
    steps: |
      Upgrade both. If the message stays, check that every package that lists the engine in `dependencies` is an addon or the app, and that no engine depends on itself through another one.
---

A lazy engine gets its own bundle. Shared addons go into the nearest bundle that all users have in common, and ember-cli could not find one.
