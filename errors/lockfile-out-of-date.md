---
title: The lockfile does not match package.json
stage: install
messages:
  - text: 'ERR_PNPM_OUTDATED_LOCKFILE  Cannot install with "frozen-lockfile" because pnpm-lock.yaml is not up to date with <ROOT>/package.json'
    package: pnpm
  - text: |-
      ERR_PNPM_LOCKFILE_CONFIG_MISMATCH  Cannot proceed with the frozen installation. The current "overrides" configuration doesn't match the value found in the lockfile
    package: pnpm
    note: You added, changed or removed an override.
  - text: "npm error `npm ci` can only install packages when your package.json and package-lock.json or npm-shrinkwrap.json are in sync. Please update your lock file with `npm install` before continuing."
    package: npm
  - text: "error Your lockfile needs to be updated, but yarn was run with `--frozen-lockfile`."
    package: yarn
    note: yarn 1
fixes:
  - kind: change-config
    when: You use pnpm
    steps: |
      Run `pnpm install --no-frozen-lockfile`, and commit `pnpm-lock.yaml`.
  - kind: change-config
    when: You use npm
    steps: |
      Run `npm install`, and commit `package-lock.json`.
  - kind: change-config
    when: You use yarn 1
    steps: |
      Run `yarn install`, and commit `yarn.lock`.
reproductions:
  - title: ERR_PNPM_OUTDATED_LOCKFILE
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
          }
        }
    run: |
      npx --yes pnpm@10.28.0 install
      npm pkg set devDependencies.ember-page-title=9.1.0
      npx --yes pnpm@10.28.0 install --frozen-lockfile
  - title: ERR_PNPM_LOCKFILE_CONFIG_MISMATCH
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
          }
        }
    run: |
      npx --yes pnpm@10.28.0 install
      npm pkg set "pnpm.overrides.@ember/string=4.0.1"
      npx --yes pnpm@10.28.0 install --frozen-lockfile
  - title: "`npm ci` can only install packages when"
    packages:
      npm: "10.9.9"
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
          }
        }
    run: |
      npx --yes npm@10.9.9 install
      npm pkg set devDependencies.ember-page-title=9.1.0
      npx --yes npm@10.9.9 ci
  - title: Your lockfile needs to be updated, but yarn was run with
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
          }
        }
    run: |
      npx --yes yarn@1.22.22 install
      npm pkg set devDependencies.ember-page-title=9.1.0
      npx --yes yarn@1.22.22 install --frozen-lockfile
---

CI installs exactly what the lockfile says, and stops when `package.json` asks for something else. This often follows a version changed by hand, such as a new override for an Ember addon. pnpm freezes the lockfile by default when the `CI` environment variable is set.
