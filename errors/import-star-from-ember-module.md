---
title: "`import *` from an Ember module does not work"
stage: build
messages:
  - text: "Using `import * as ${local} from '${importPath}'` is not supported."
    package: "babel-plugin-ember-modules-api-polyfill"
    versions: ">=2.3.2"
  - text: "Unexpected non-default import from 'ember'"
    package: "babel-plugin-ember-modules-api-polyfill"
    versions: ">=1.5.0"
fixes:
  - kind: change-code
    steps: |
      Import the names that you use.

      ```diff
      -import * as EmberObject from "@ember/object";
      +import EmberObject, { action, computed } from "@ember/object";
      ```
reproductions:
  - packages:
      ember-source: "2.18.2"
      babel-plugin-ember-modules-api-polyfill: "2.13.4"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2
      npm install --legacy-peer-deps
    files:
      app/run.js: |
        import * as service from '@ember/service';

        export default service.inject;
    run: npx ember build --environment=development
---

In classic builds, Babel turns each imported name into a property of the global `Ember`. It can't do that for all names at once.
