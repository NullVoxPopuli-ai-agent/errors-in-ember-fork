---
title: "An addon uses a `contentFor` type that is going away"
stage: build
messages:
  - text: "Addon `${addonName}` is using the deprecated `${deprecatedType}` type in its `contentFor` method. Please see the deprecation guide for the correct path forward."
    package: "ember-cli"
    versions: ">=6.3.0"
    note: "A deprecation warning."
fixes:
  - kind: change-config
    when: "The addon is from npm"
    steps: |
      Upgrade the addon to its newest version.
  - kind: change-code
    when: "The addon is yours"
    steps: |
      Export a function from the addon, and let the app call it in `app/app.js` or `app/config/environment.js`.
reproductions:
  - packages:
      ember-source: "6.7.0"
      ember-cli: "7.5.0"
    project: |
      pnpm dlx ember-cli@6.7.2 new my-app --blueprint @ember-tooling/classic-build-app-blueprint --pnpm --skip-git
      cd my-app
      pnpm add -D ember-cli@7.5.0
    files:
      lib/my-addon/package.json: |
        {
          "name": "my-addon",
          "keywords": ["ember-addon"]
        }
      lib/my-addon/index.js: |
        'use strict';

        module.exports = {
          name: 'my-addon',

          contentFor(type) {
            return type === 'app-prefix' ? '// my-addon' : '';
          },
        };
    run: |
      npm pkg set "ember-addon.paths[]=lib/my-addon"
      npx ember build --environment=development
related:
  - classic-addon-content-for
---

`app-boot`, `app-prefix`, `app-suffix`, `config-module` and others put JavaScript into the app as text. A build with modules has no place for that.
