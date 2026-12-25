---
title: "Browser code for FastBoot is in an old folder"
stage: build
messages:
  - text: "FastBoot build no longer supports ${rootPath}/app/(instance-)?initializers/browser structure. Please refer to http://ember-fastboot.com/docs/addon-author-guide#browser-only-or-node-only-initializers for a migration path."
    package: "ember-cli-fastboot"
    versions: ">=1.0.0"
  - text: "Having fastboot specific code in app directory of ${rootPath} is deprecated. Please move it to fastboot/app directory."
    package: "ember-cli-fastboot"
    versions: ">=1.0.0 <3.2.0"
    note: "A deprecation warning."
  - text: "Having fastboot specific code in app directory of ${rootPath} is deprecated. Please move it to fastboot/app directory."
    package: "ember-cli-fastboot"
    versions: ">=3.2.0"
  - text: "The fastboot service does not have an `isFastboot` property. This is likely a typo. Please use `isFastBoot` instead."
    package: "ember-cli-fastboot"
    versions: ">=3.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Move code for the server to `fastboot/`. Keep browser code in the app, and guard it:

      ```js
      if (typeof FastBoot === "undefined") {
        window.addEventListener("resize", update);
      }
      ```

      The property of the service is `isFastBoot`, with a capital B.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli-fastboot: "4.1.5"
      fastboot: "4.1.5"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli-fastboot=4.1.5
      npm install --legacy-peer-deps
    files:
      app/initializers/browser/cart.js: |
        export function initialize() {}

        export default { initialize };
    run: npx ember build --environment=development
---

Before version 1.0, FastBoot used folders inside `app/initializers` to choose which code runs where.
