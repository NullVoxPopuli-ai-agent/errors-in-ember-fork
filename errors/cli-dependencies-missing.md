---
title: "Dependencies are not installed"
stage: install
messages:
  - text: |-
      Missing npm packages:
      Package: ${name}
        * Specified: ${versionSpecified}
        * Installed: (not installed)

      Run `npm install` to install missing dependencies.
    package: "ember-cli-dependency-checker"
    versions: ">=2.0.0"
    note: "It names each package. The command can also be `yarn install` or `pnpm install`."
  - text: "No dependencies installed. Run ${commandText} to install missing dependencies."
    package: "ember-cli"
    versions: ">=0.2.7 <5.0.0"
  - text: "Required packages are missing, run `npm install` from this directory to install them."
    package: "ember-cli"
    versions: ">=3.14.0 <5.4.0"
  - text: "Required packages are missing, run `${installCommand}` from this directory to install them."
    package: "ember-cli"
    versions: ">=5.4.0"
  - text: "node_modules appears empty, you may need to run `npm install`"
    package: "ember-cli"
    versions: ">=1.13.15 <3.14.0"
  - text: "The loader.js addon is missing from your project, please add it to `package.json`."
    package: "ember-cli"
    versions: ">=2.3.0 <3.22.0"
fixes:
  - kind: change-config
    steps: |
      ```sh
      pnpm install
      ```

      If the message stays, delete `node_modules` and install with the package manager that made the lockfile.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli-dependency-checker: "3.3.3"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli-dependency-checker=3.3.3
      npm install --legacy-peer-deps
    run: |
      rm -rf node_modules/ember-page-title
      npx ember build --environment=development
---

ember-cli compares `package.json` with `node_modules` before it does anything.
