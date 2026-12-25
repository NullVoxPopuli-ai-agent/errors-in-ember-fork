---
title: "An addon uses private destruction APIs of Ember"
stage: runtime
messages:
  - text: "setSourceDestroying is deprecated, use the destroy() API to destroy the object directly instead"
    package: "ember-source"
    versions: ">=3.20.0 <4.0.0"
    note: "A deprecation warning, with the id `meta-destruction-apis`."
  - text: "setSourceDestroyed is deprecated, use the destroy() API to destroy the object directly instead"
    package: "ember-source"
    versions: ">=3.20.0 <4.0.0"
    note: "A deprecation warning, with the id `meta-destruction-apis`."
  - text: "isSourceDestroying is deprecated, use the isDestroying() API to check the object destruction state directly instead"
    package: "ember-source"
    versions: ">=3.20.0 <4.0.0"
    note: "A deprecation warning, with the id `meta-destruction-apis`."
  - text: "isSourceDestroyed is deprecated, use the isDestroyed() API to check the object destruction state directly instead"
    package: "ember-source"
    versions: ">=3.20.0 <4.0.0"
    note: "A deprecation warning, with the id `meta-destruction-apis`."
fixes:
  - kind: change-code
    steps: |
      Import from `@ember/destroyable`: `destroy`, `isDestroying`, `isDestroyed` and `registerDestructor`. If the call is in an addon, upgrade the addon.
  - kind: install-polyfill
    when: "You are on ember-source 3.21 or older"
    package: "ember-destroyable-polyfill"
    url: "https://github.com/ember-polyfills/ember-destroyable-polyfill"
    steps: |
      It adds `@ember/destroyable` to old versions of Ember.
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
          Ember.meta({}).isSourceDestroying();
        }

        export default { initialize };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/meta-destruction-apis
---

Ember got a public API for this in 3.22, and removed the private one in 4.0.
