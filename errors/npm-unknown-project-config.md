---
title: "npm reads the pnpm settings in `.npmrc`"
stage: install
messages:
  - text: 'npm warn Unknown project config "${name}". This will stop working in the next major version of npm. See `npm help npmrc` for supported config options.'
    package: npm
    note: "A warning. Reproduced with npm 11."
fixes:
  - kind: change-config
    steps: |
      If the project uses pnpm, move its settings from `.npmrc` to `pnpm-workspace.yaml`, in camel case. pnpm 10 and newer read them there:

      ```yaml
      shellEmulator: true
      ignoreWorkspaceRootCheck: true
      ```

      Keep registries and tokens in `.npmrc`.
  - kind: change-config
    when: You ran npm or npx by habit
    steps: |
      Use `pnpm` and `pnpm dlx` in a pnpm project. The warning does no harm.
reproductions:
  - packages:
      npm: "11.21.3"
      node: "24.24.0"
    project: |
      mkdir my-app
      cd my-app
      npm init --yes
    files:
      .npmrc: |
        shell-emulator=true
        ignore-workspace-root-check=true
    run: npm install
related:
  - wrong-package-manager
links:
  - title: "pnpm settings"
    url: https://pnpm.io/settings
---

npm and pnpm both read `.npmrc`. npm does not know the settings of pnpm, such as `shell-emulator`, and warns about each one. Codemods for Ember run through `npx`, so the warning shows up during an upgrade of a pnpm project too.
