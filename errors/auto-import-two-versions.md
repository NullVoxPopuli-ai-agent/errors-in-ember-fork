---
title: "Two packages need different versions of one dependency"
stage: build
messages:
  - text: "${name} and ${name} are using different versions of ${specifier} (${entrypoint} vs ${entrypoint})"
    package: "ember-auto-import"
    versions: ">=1.0.0 <1.2.21"
  - text: "${packageName} and ${packageName} are using different versions of ${specifier} (${nextVersion} located at ${entrypoint} vs ${haveVersion} located at ${entrypoint})"
    package: "ember-auto-import"
    versions: ">=1.2.21 <2.2.0"
  - text: "${packageName} needs ${packageName} satisfying ${requestedRange}, but we have version ${haveVersion} because of ${map}"
    package: "ember-auto-import"
    versions: ">=2.2.0"
fixes:
  - kind: change-config
    steps: |
      Choose the version that both can use, and pin it with an override. If the ranges do not overlap, upgrade the package that has the older range.
---

`ember-auto-import` puts one copy of each package in the app. It stops when two addons can't share a copy.
