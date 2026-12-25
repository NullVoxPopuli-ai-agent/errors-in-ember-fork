---
title: "ember-cli can't run npm, yarn or pnpm"
stage: install
messages:
  - text: |-
      Ember CLI is now using the global NPM, but was not able to find it.
      Please install NPM using the instructions at https://github.com/npm/npm
    package: "ember-cli"
    versions: ">=2.12.0 <2.17.0"
  - text: |-
      Ember CLI is now using the global npm, but was not able to find it.
      Please install npm using the instructions at https://github.com/npm/npm
    package: "ember-cli"
    versions: ">=2.17.0"
  - text: |-
      Ember CLI is now using yarn, but was not able to find it.
      Please install yarn using the instructions at https://classic.yarnpkg.com/en/docs/install
    package: "ember-cli"
    versions: ">=3.20.0"
  - text: |-
      Ember CLI is now using pnpm, but was not able to find it.
      Please install pnpm using the instructions at https://pnpm.io/installation
    package: "ember-cli"
    versions: ">=4.0.0"
  - text: |-
      Ember CLI is now using the global npm, but your npm version is outdated.
      Please update your global npm version by running: npm install -g npm
    package: "ember-cli"
    versions: ">=2.17.0 <4.12.0"
  - text: |-
      Ember CLI is now using the global NPM, but your NPM version is outdated.
      Please update your global NPM version by running: npm install -g npm
    package: "ember-cli"
    versions: ">=2.12.0 <2.17.0"
  - text: "Yarn could not be found."
    package: "ember-cli"
    versions: ">=2.13.0 <3.20.0"
  - text: 'NPM command "${command}" can not be translated to Yarn command'
    package: "ember-cli"
    versions: ">=2.13.0 <2.17.0"
  - text: 'NPM command "${command} ${packages}" can not be translated to Yarn command'
    package: "ember-cli"
    versions: ">=2.13.3 <2.17.0"
  - text: 'npm command "${command} ${packages}" can not be translated to Yarn command'
    package: "ember-cli"
    versions: ">=2.17.0"
  - text: 'npm command "${command}" can not be translated to Yarn command'
    package: "ember-cli"
    versions: ">=2.17.0"
  - text: 'npm command "${command} ${packages}" can not be translated to pnpm command'
    package: "ember-cli"
    versions: ">=4.0.0"
  - text: 'npm command "${command}" can not be translated to pnpm command'
    package: "ember-cli"
    versions: ">=4.0.0"
  - text: "--pnpm support is not enabled by default. Please prefix your command with EMBER_CLI_PNPM=true"
    package: "ember-cli"
    versions: ">=5.1.0 <5.3.0"
  - text: "Yarn v2 is not fully supported. Proceeding with yarn: ${version}"
    package: "ember-cli"
    versions: ">=3.20.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Turn on Corepack, which comes with Node up to version 24, or install the tool.

      ```sh
      corepack enable
      # or
      npm install --global pnpm
      ```

      ember-cli chooses the tool from the lockfile. Delete lockfiles of tools that you don't use, or pass `--npm`, `--yarn` or `--pnpm`.
reproductions:
  - packages:
      ember-cli: "7.5.0"
    project: |
      mkdir work
      cd work
    run: |
      mkdir bin
      ln -s "$(command -v node)" bin/node
      npm install --silent --prefix cli ember-cli@7.5.0
      PATH="$PWD/bin:/bin" node cli/node_modules/ember-cli/bin/ember new my-app --skip-git --pnpm
---

`ember install`, `ember new` and `ember addon` call the package manager for you.
