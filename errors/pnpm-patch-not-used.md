---
title: A pnpm patch no longer matches the package it changes
stage: install
messages:
  - text: "ERR_PNPM_UNUSED_PATCH  The following patches were not used: ${package}@${version}"
    package: pnpm
  - text: "ERR_PNPM_PATCH_FAILED  Could not apply patch ${patch} to ${directory}"
    package: pnpm
fixes:
  - kind: change-config
    when: The new version of the package has the change
    steps: |
      Remove the patch from `patchedDependencies`, and delete the patch file.
  - kind: change-config
    when: You still need the change
    steps: |
      Run `pnpm patch <package>`, make the change again, and run the `pnpm patch-commit` command that it prints.
---

A pnpm patch is for one version of a package. After an upgrade of that package, no installed version matches, or the lines that the patch changes are gone. Apps often patch old Ember addons, so this is common during an Ember upgrade.
