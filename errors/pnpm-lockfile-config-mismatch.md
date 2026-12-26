---
title: "pnpm: the `overrides` or patches do not match the lockfile"
stage: install
messages:
  - text: 'Cannot proceed with the frozen installation. The current "${setting}" configuration doesn''t match the value found in the lockfile'
    package: "pnpm"
    note: "The code is `ERR_PNPM_LOCKFILE_CONFIG_MISMATCH`."
fixes:
  - kind: change-config
    steps: |
      Update the lockfile on your computer, and commit it:

      ```shell
      pnpm install --no-frozen-lockfile
      ```
  - kind: change-config
    when: "The lockfile is up to date, and only CI fails"
    steps: |
      Use the same major version of pnpm on your computer and in CI. Set it in `packageManager` in `package.json`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 
      printf 'overrides:\n  ember-modifier: 4.3.0\n' >> pnpm-workspace.yaml
    run: pnpm install --frozen-lockfile
---

CI installs with a frozen lockfile. The error follows a change of `overrides`, `patchedDependencies` or a similar setting without a new install.

pnpm 11 and newer read `overrides` only from `pnpm-workspace.yaml`. For a project that has them in `package.json`, a newer pnpm sees no overrides, which is a mismatch as well.
