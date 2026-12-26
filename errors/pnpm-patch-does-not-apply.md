---
title: "pnpm: a patch does not fit the new version of a package"
stage: install
messages:
  - text: "Could not apply patch ${patch} to ${path}"
    package: "pnpm"
    note: "A warning in pnpm 10. Newer versions stop with `ERR_PNPM_PATCH_FAILED`."
fixes:
  - kind: change-config
    steps: |
      Look if the new version has the fix already. If it does, delete the patch file and its line in `patchedDependencies`. If not, make the patch again:

      ```shell
      pnpm patch ember-page-title
      # change the files in the folder that the command prints
      pnpm patch-commit <folder>
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-page-title: "9.1.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-page-title@9.1.0
      mkdir patches
      cat > patches/ember-page-title.patch <<'EOF'
      diff --git a/addon-main.cjs b/addon-main.cjs
      --- a/addon-main.cjs
      +++ b/addon-main.cjs
      @@ -1,2 +1,2 @@
      -a line of an older version
      +a changed line
       another line of an older version
      EOF
      printf 'patchedDependencies:\n  ember-page-title: patches/ember-page-title.patch\n' >> pnpm-workspace.yaml
    run: pnpm install --no-frozen-lockfile
related:
  - pnpm-patch-not-used
  - pnpm-lockfile-config-mismatch
---

The patch was made for an older version, and its lines are not in the new one. With pnpm 10 the install goes on without the change, so the bug that the patch fixed can come back.
