---
title: "The template compiler can't find `ember-source`"
stage: build
messages:
  - text: "ember-cli-htmlbars: Cannot find the ember-source addon as part of the project, please ensure that 'ember-source' is in your projects dependencies or devDependencies"
    package: "ember-cli-htmlbars"
    versions: ">=5.0.0"
  - text: "Could not find `ember-source`. Please install `ember-source` by running `ember install ember-source`."
    package: "ember-cli"
    versions: ">=5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "no ember version!"
    package: "@embroider/compat"
    versions: ">=3.5.7 <4.0.0"
fixes:
  - kind: change-config
    steps: |
      ```sh
      pnpm add --save-dev ember-source
      ```

      If it is in `package.json` already, delete `node_modules` and install again. In a monorepo, the package that runs the build has to list it.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    run: |
      npm uninstall --legacy-peer-deps ember-source
      npx ember build --environment=development
---

Templates are compiled with the compiler from `ember-source`, so it must be the version of the app.
