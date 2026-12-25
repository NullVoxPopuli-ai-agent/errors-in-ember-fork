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
reproductions:
  - title: ERR_PNPM_UNUSED_PATCH
    packages:
      pnpm: "10.28.0"
      ember-page-title: "9.1.0"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "ember-page-title": "9.1.0"
          },
          "pnpm": {
            "patchedDependencies": {
              "ember-page-title@9.0.0": "patches/title.patch"
            }
          }
        }
      patches/title.patch: |
        diff --git a/package.json b/package.json
        --- a/package.json
        +++ b/package.json
        @@ -1,3 +1,3 @@
         {
        -  "name": "something-else",
        +  "name": "changed",
           "version": "1.0.0",
    run: "npx --yes pnpm@10.28.0 install"
  - title: ERR_PNPM_PATCH_FAILED
    packages:
      pnpm: "10.28.0"
      ember-page-title: "9.0.0"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "ember-page-title": "9.0.0"
          },
          "pnpm": {
            "patchedDependencies": {
              "ember-page-title@9.0.0": "patches/title.patch"
            }
          }
        }
      patches/title.patch: |
        diff --git a/package.json b/package.json
        --- a/package.json
        +++ b/package.json
        @@ -1,3 +1,3 @@
         {
        -  "name": "something-else",
        +  "name": "changed",
           "version": "1.0.0",
    run: "npx --yes pnpm@10.28.0 install"
---

A pnpm patch is for one version of a package. After an upgrade of that package, no installed version matches, or the lines that the patch changes are gone. Apps often patch old Ember addons, so this is common during an Ember upgrade.
