---
title: "Ember no longer has globals or a globals resolver"
stage: boot
messages:
  - text: "Using the globals resolver is deprecated. Use the ember-resolver package instead. See https://deprecations.emberjs.com/v3.x#toc_ember-deprecate-globals-resolver"
    package: "ember-source"
    versions: ">=3.16.0 <4.0.0"
    note: "A deprecation warning, with the id `ember.globals-resolver`."
  - text: "Configuring Ember's boot options via `window.ENV` is deprecated, please migrate to `window.EmberENV` instead."
    package: "ember-source"
    versions: ">=3.15.0 <3.19.0"
    note: "A deprecation warning, with the id `ember-environment.window.env`."
  - text: "Accessing Ember.EXTEND_PROTOTYPES is deprecated, please migrate to Ember.ENV.EXTEND_PROTOTYPES"
    package: "ember-source"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-env.old-extend-prototypes`."
  - text: "Use of Ember.Logger is deprecated. Please use `console` for logging."
    package: "ember-source"
    versions: ">=3.2.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-console.deprecate-logger`."
fixes:
  - kind: change-code
    steps: |
      Import Ember's APIs, and use the `ember-resolver` package for the app's resolver.

      ```js
      import Application from "@ember/application";
      import Resolver from "ember-resolver";

      export default class App extends Application {
        Resolver = Resolver;
      }
      ```

      Use `console` in place of `Ember.Logger`, and `window.EmberENV` in place of `window.ENV`.
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/instance-initializers/run.js: |
        import Ember from 'ember';

        export function initialize() {
          Ember.Logger.log('Started');
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-globals-resolver"
    url: https://deprecations.emberjs.com/id/ember-globals-resolver
  - title: "Deprecation guide: ember-env-old-extend-prototypes"
    url: https://deprecations.emberjs.com/id/ember-env-old-extend-prototypes
  - title: "Deprecation guide: ember-console-deprecate-logger"
    url: https://deprecations.emberjs.com/id/ember-console-deprecate-logger
---

These are from the time when Ember was a script tag. ember-source 4.0 removed the globals build.
