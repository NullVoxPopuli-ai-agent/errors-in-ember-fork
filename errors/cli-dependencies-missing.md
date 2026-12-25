---
title: "Dependencies are not installed"
stage: install
messages:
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
---

ember-cli compares `package.json` with `node_modules` before it does anything.
