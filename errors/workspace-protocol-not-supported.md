---
title: "The package manager can't resolve a `workspace:` dependency"
stage: install
messages:
  - text: |-
      npm error code EUNSUPPORTEDPROTOCOL
      npm error Unsupported URL Type "workspace:": workspace:*
    package: npm
  - text: 'ERR_PNPM_WORKSPACE_PKG_NOT_FOUND  In ${directory}: "${package}@workspace:*" is in the dependencies but no package named "${package}" is present in the workspace'
    package: pnpm
  - text: 'error Couldn''t find any versions for "${package}" that matches "workspace:*"'
    package: yarn
    note: yarn 1
fixes:
  - kind: change-config
    when: You ran npm or yarn 1 in a pnpm monorepo, such as an Ember v2 addon
    steps: |
      Install with pnpm, from the root of the monorepo.
  - kind: change-config
    when: You use pnpm
    steps: |
      Add the folder of the package to `packages` in `pnpm-workspace.yaml`, and check that the `name` in its `package.json` is the same.
---

`workspace:` points at another package in the same monorepo. The v2 addon blueprint uses it to link the test app to the addon. npm and yarn 1 don't support it, and pnpm needs the package to be part of the workspace.
