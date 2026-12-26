---
title: "FastBoot shows other errors after the first page that failed"
stage: runtime
messages:
  - text: "TypeError: Cannot set property default of #<Object> which has only a getter"
    package: "fastboot"
    note: "On a page after the first one that failed."
  - text: "ReferenceError: Cannot access '${name}' before initialization"
    package: "fastboot"
    note: "On a page after the first one that failed."
  - text: "TypeError: Invalid value used as weak map key"
    package: "fastboot"
    note: "On a page after the first one that failed."
fixes:
  - kind: change-code
    steps: |
      Look at the first error in the output, on the first page that failed. That one is the cause, and the errors on later pages go away with it.

      It is often `document is not defined` or `window is not defined`, from a package that uses the DOM while it loads. Load that package only in the browser:

      ```js
      if (typeof document !== "undefined") {
        const { default: Chart } = await import("my-chart-package");
      }
      ```
awaiting:
  - release: "FastBoot 7, which renders with a DOM in classic and Vite apps"
    checked: "2026-12-26"
    note: |
      With the code of this pull request from 2026-11-30, a package that uses `document` while it loads renders without an error. We tried it in a classic Ember 6.4 app. It needs `ember-source` 6.4 or newer.
    pulls:
      - title: "FastBoot 7: render with a DOM, for classic and Vite apps"
        url: https://github.com/ember-fastboot/ember-cli-fastboot/pull/990
reproductions:
  - title: "Before initialization"
    packages:
      ember-source: "5.12.0"
      ember-cli-fastboot: "4.1.5"
      prember: "2.1.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      mkdir ../my-lib
      echo '{"name":"my-lib","version":"1.0.0","type":"module","exports":"./index.js"}' > ../my-lib/package.json
      echo 'const el = document.createElement("p"); export default class Hello { static el = el; }' > ../my-lib/index.js
      npm pack ../my-lib
      npm install --legacy-peer-deps --save-dev ember-cli-fastboot@4.1.5 prember@2.1.0 ./my-lib-1.0.0.tgz
      sed -i "s|// Add options here|prember: { urls: ['/', '/a', '/b'] },|" ember-cli-build.js
      sed -i "s|Router.map(function () {|Router.map(function () { this.route('a'); this.route('b');|" app/router.js
    files:
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import hello from 'my-lib';

        export default class ApplicationRoute extends Route {
          model() {
            return new hello();
          }
        }
    run: PREMBER=true npx ember build --environment=production
  - title: "Only a getter"
    packages:
      ember-source: "5.12.0"
      ember-cli-fastboot: "4.1.5"
      prember: "2.1.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      mkdir ../my-lib
      echo '{"name":"my-lib","version":"1.0.0","type":"module","exports":"./index.js"}' > ../my-lib/package.json
      echo 'var el = document.createElement("p"); var hello = () => el; export { hello as default };' > ../my-lib/index.js
      npm pack ../my-lib
      npm install --legacy-peer-deps --save-dev ember-cli-fastboot@4.1.5 prember@2.1.0 ./my-lib-1.0.0.tgz
      sed -i "s|// Add options here|prember: { urls: ['/', '/a', '/b'] },|" ember-cli-build.js
      sed -i "s|Router.map(function () {|Router.map(function () { this.route('a'); this.route('b');|" app/router.js
    files:
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import hello from 'my-lib';

        export default class ApplicationRoute extends Route {
          model() {
            return hello();
          }
        }
    run: PREMBER=true npx ember build --environment=production
  - title: "Weak map key"
    packages:
      ember-source: "5.12.0"
      ember-cli-fastboot: "4.1.5"
      prember: "2.1.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0
      npm install --legacy-peer-deps
      mkdir ../my-lib
      echo '{"name":"my-lib","version":"1.0.0","type":"module","exports":"./index.js"}' > ../my-lib/package.json
      echo 'var el = document.createElement("p"); var hello = () => "x"; export { hello as default };' > ../my-lib/index.js
      npm pack ../my-lib
      npm install --legacy-peer-deps --save-dev ember-cli-fastboot@4.1.5 prember@2.1.0 ./my-lib-1.0.0.tgz
      sed -i "s|// Add options here|prember: { urls: ['/', '/a', '/b'] },|" ember-cli-build.js
      sed -i "s|Router.map(function () {|Router.map(function () { this.route('a'); this.route('b');|" app/router.js
      npm install --legacy-peer-deps --save-dev ember-template-imports@4
    files:
      app/templates/application.hbs: |
        <Hello />
      app/components/hello.gjs: |
        import hello from 'my-lib';

        <template>{{(hello)}}</template>
    run: PREMBER=true npx ember build --environment=production
related:
  - prember-page-failed
  - element-in-fastboot
---

FastBoot loads the app once and uses it for many pages. If a module throws while it loads on the first page, it stays half loaded. The next pages use the half-loaded module, and fail with an error that says nothing about the cause.

With prember, all pages are in one output, so the cause is at the first `pre-render … failed with exception`. On a server, it is in the log of the first request after a start.
