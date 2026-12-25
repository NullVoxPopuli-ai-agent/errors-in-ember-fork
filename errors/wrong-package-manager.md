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
reproductions:
  - title: This project is configured to use yarn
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
          "packageManager": "yarn@4.5.0"
        }
    run: "npx --yes pnpm@10.28.0 install"
  - title: 'defines "packageManager": "yarn@4.5.0"'
    packages:
      yarn: "1.22.22"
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
          "packageManager": "yarn@4.5.0"
        }
    run: "npx --yes yarn@1.22.22 install"
  - title: 'Use "pnpm install" for installation in this project.'
    packages:
      npm: "10.9.9"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {},
          "scripts": {
            "preinstall": "npx only-allow pnpm"
          }
        }
    run: "npx --yes npm@10.9.9 install"
---

`package.json` says which package manager the project uses. Another one ignores the lockfile and the overrides of the project, so it can install other versions of Ember addons.
