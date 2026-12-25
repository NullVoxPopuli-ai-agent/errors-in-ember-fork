---
title: "`podModulePrefix` does not start with `modulePrefix`"
stage: build
messages:
  - text: "Your podModulePrefix (${podModulePrefix}) does not start with your app module prefix (${modulePrefix}). Not gonna support that silliness."
    package: "@embroider/core"
    versions: ">=3.0.0"
fixes:
  - kind: change-config
    steps: |
      Make it start with the name of the app, such as `my-app/pods`, and move the folder to match. If you don't use pods, remove `podModulePrefix` from `config/environment.js` and from `app/app.js`.
reproductions:
  - packages:
      ember-cli: "7.5.0"
      ember-source: "7.5.0"
      "@embroider/core": "4.6.11"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D @embroider/core@4.6.11
    files:
      config/environment.js: |
        'use strict';

        module.exports = function (environment) {
          return {
            modulePrefix: 'my-app',
            podModulePrefix: 'other-app/pods',
            environment,
            rootURL: '/',
            locationType: 'history',
            EmberENV: {},
            APP: {},
          };
        };
      app/pods/cart/template.hbs: |
        Cart
    run: pnpm build
---

Embroider has to turn a component name into a path in your app. A prefix from another place gives it nothing to look in.
