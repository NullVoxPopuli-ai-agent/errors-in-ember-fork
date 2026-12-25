---
title: The project needs another package manager
stage: install
messages:
  - text: "ERROR  This project is configured to use ${manager}"
    package: pnpm
  - text: |-
      error This project's package.json defines "packageManager": "${manager}@${version}". However the current global version of Yarn is ${yarnVersion}.
    package: yarn
    note: yarn 1
  - text: 'Use "pnpm install" for installation in this project.'
    package: only-allow
    note: "From a `preinstall` script that runs `only-allow pnpm`."
fixes:
  - kind: change-config
    when: You want to use the package manager that the project chose
    steps: |
      Read `packageManager` in `package.json`, and install with that one. `corepack enable` lets Node.js pick the right version by itself, if your Node.js version includes Corepack.
  - kind: change-config
    when: The project moved to another package manager
    steps: |
      Change `packageManager`, remove any `only-allow` script, and delete the old lockfile.
---

`package.json` says which package manager the project uses. Another one ignores the lockfile and the overrides of the project, so it can install other versions of Ember addons.
