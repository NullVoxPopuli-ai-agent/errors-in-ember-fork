---
title: "A classic production build is blank with webpack 5.114"
stage: runtime
messages:
  - text: "EAI_DISCOVERED_EXTERNALS_START is not defined"
    package: "ember-auto-import"
    versions: ">=2.12.1 <=2.13.2"
  - text: "Could not find module `@warp-drive/ember/install` imported from `${name}/app`"
    package: "loader.js"
    note: "After the error above, in a new classic app."
fixes:
  - kind: pin-dependency
    package: "webpack"
    version: "5.113.0"
    steps: |
      Keep webpack at 5.113.0 until ember-auto-import has a fix. With pnpm:

      ```yaml
      # pnpm-workspace.yaml
      overrides:
        webpack: 5.113.0
      ```
  - kind: change-config
    steps: |
      Or tell webpack not to write strings with backticks:

      ```js
      // ember-cli-build.js
      const app = new EmberApp(defaults, {
        autoImport: {
          webpack: { output: { environment: { templateLiteral: false } } },
        },
      });
      ```
conflicts:
  - packages:
      ember-auto-import: ">=2.12.1 <=2.13.2"
      webpack: ">=5.114.0"
    note: "Production builds only."
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-auto-import: "2.13.2"
      webpack: "5.114.4"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --blueprint @ember-tooling/classic-build-app-blueprint --pnpm --skip-git
      cd my-app
      pnpm add -D webpack@5.114.4 ember-auto-import@2.13.2
    run: npx ember serve --environment=production
    result: Open the page, and look at the browser console.
related:
  - auto-import-webpack-errors
  - prember-page-failed
---

Only production builds have the error. Development builds, also those of `ember test`, are not minified, so it can reach users unnoticed. In FastBoot and prember it stops the page with the same text.

ember-auto-import writes placeholders in the webpack output and replaces them after the build. It looks for them with quotes around the names. Since 5.114.0, webpack's minifier can write backticks instead, and the placeholders stay in the file. It chooses this for each file, so a small app can work until it gets another dependency.
