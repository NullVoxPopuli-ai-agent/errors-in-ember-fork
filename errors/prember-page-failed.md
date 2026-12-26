---
title: "A page fails while prember or FastBoot renders it"
stage: build
messages:
  - text: "pre-render ${url} failed with exception: ${error}"
    package: "prember"
  - text: "Some pre-rendered URLs had failures"
    package: "prember"
    versions: ">=0.2.0"
  - text: "There was an error running your app in fastboot. More info about the error:"
    package: "ember-cli-fastboot"
    versions: ">=1.0.0 <5.0.3"
  - text: "ReferenceError: structuredClone is not defined"
    package: "fastboot"
    note: "In FastBoot. Browsers have it."
  - text: "ReferenceError: AbortController is not defined"
    package: "fastboot"
    note: "In FastBoot. Browsers have it."
fixes:
  - kind: change-config
    when: "The error names something that Node has, such as `structuredClone`"
    steps: |
      FastBoot runs the app with only a few globals. Add the ones that are missing in `config/fastboot.js`:

      ```js
      module.exports = function () {
        return {
          buildSandboxGlobals(defaultGlobals) {
            return { ...defaultGlobals, structuredClone, AbortController };
          },
        };
      };
      ```
  - kind: change-code
    when: "The error names something that only a browser has, such as `document`"
    steps: |
      Run the code only in the browser: in a modifier, or behind `if (typeof document !== "undefined")`. For a package, use `await import("…")` in that place.
awaiting:
  - release: "FastBoot 7, which renders with a DOM in classic and Vite apps"
    checked: "2026-12-26"
    note: |
      FastBoot 7 has a DOM and no sandbox, so `document`, `structuredClone` and `AbortController` exist. It also has its own `prerender`, for classic and Vite apps. It needs `ember-source` 6.4 or newer.
    pulls:
      - title: "FastBoot 7: render with a DOM, for classic and Vite apps"
        url: https://github.com/ember-fastboot/ember-cli-fastboot/pull/990
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli-fastboot: "4.1.5"
      prember: "2.1.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-cli-fastboot@4.1.5 prember@2.1.0
      sed -i "s|// Add options here|prember: { urls: ['/'] },|" ember-cli-build.js
    files:
      app/routes/application.js: |
        import Route from '@ember/routing/route';

        export default class ApplicationRoute extends Route {
          model() {
            return structuredClone({ name: 'Zoey' });
          }
        }
    run: PREMBER=true npx ember build
related:
  - element-in-fastboot
  - fastboot-module-not-allowed
  - fastboot-ember-data-fetch-missing
  - fastboot-errors-after-first-failure
---

`Some pre-rendered URLs had failures` is only the end of the output. The reason is above it, in the line `pre-render … failed with exception`.

The line can also say `200 OK` below an error. The page is then rendered, but its content can be missing.

An upgrade of ember-data can bring in this error, because newer versions call `structuredClone` and `AbortController`.
