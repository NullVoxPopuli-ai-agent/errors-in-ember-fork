---
title: "Two packages need different versions of one dependency"
stage: build
messages:
  - text: "${name} and ${name} are using different versions of ${specifier} (${entrypoint} vs ${entrypoint})"
    package: "ember-auto-import"
    versions: ">=1.0.0 <1.2.21"
  - text: "${packageName} and ${packageName} are using different versions of ${specifier} (${nextVersion} located at ${entrypoint} vs ${haveVersion} located at ${entrypoint})"
    package: "ember-auto-import"
    versions: ">=1.2.21 <2.2.0"
  - text: "${packageName} needs ${packageName} satisfying ${requestedRange}, but we have version ${haveVersion} because of ${map}"
    package: "ember-auto-import"
    versions: ">=2.2.0"
fixes:
  - kind: change-config
    steps: |
      Choose the version that both can use, and pin it with an override. If the ranges do not overlap, upgrade the package that has the older range.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-auto-import: "2.13.2"
      lodash: "3.10.1"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-auto-import=2.13.2
      npm install --legacy-peer-deps
    files:
      lib/my-addon/package.json: |
        {
          "name": "my-addon",
          "version": "1.0.0",
          "keywords": [
            "ember-addon"
          ],
          "dependencies": {
            "ember-cli-babel": "*",
            "ember-auto-import": "*",
            "lodash": "^3.10.1"
          }
        }
      lib/my-addon/index.js: |
        'use strict';

        module.exports = {
          name: 'my-addon',
        };
      lib/my-addon/addon/index.js: |
        import _ from 'lodash';

        export default _;
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import _ from 'lodash';

        export default class ApplicationRoute extends Route {
          model() {
            return _.VERSION;
          }
        }
    run: |
      npm install --legacy-peer-deps lodash@4.17.21
      npm install --legacy-peer-deps --prefix lib/my-addon lodash@3.10.1
      npm pkg set "ember-addon.paths[]=lib/my-addon"
      npx ember build --environment=development
---

`ember-auto-import` puts one copy of each package in the app. It stops when two addons can't share a copy.
