---
title: "FastBoot does not allow the host"
stage: runtime
messages:
  - text: "You must provide a hostWhitelist to retrieve the host"
    package: "fastboot"
    versions: ">=0.0.1"
  - text: "The host header did not match a hostWhitelist entry"
    package: "fastboot"
    versions: ">=0.0.1 <1.0.0"
  - text: "The host header did not match a hostWhitelist entry. Host header: ${host}"
    package: "fastboot"
    versions: ">=1.0.0"
fixes:
  - kind: change-config
    steps: |
      ```js
      // config/environment.js
      fastboot: {
        hostWhitelist: ["example.com", /^localhost:\d+$/],
      }
      ```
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
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service fastboot;

          model() {
            return this.fastboot.isFastBoot ? this.fastboot.request.host : '';
          }
        }
    run: npx ember serve
    result: Open the page, and look at the terminal.
---

A visitor can put anything in the `Host` header, so FastBoot only trusts hosts that you name.
