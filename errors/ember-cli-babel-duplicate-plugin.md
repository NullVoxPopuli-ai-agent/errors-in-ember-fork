---
title: "An addon adds a Babel plugin that `ember-cli-babel` has already"
stage: build
messages:
  - text: "${parentName} has added the decorators plugin to its build, but ember-cli-babel provides these by default now! You can remove the transforms, or the addon that provided them, such as @ember-decorators/babel-transforms. Ember supports the stage 1 decorator spec and transforms, so if you were using stage 2, you'll need to ensure that your decorators are compatible, or convert them to stage 1."
    package: "ember-cli-babel"
    versions: ">=7.7.3"
    note: "A warning."
  - text: "${parentName} has added the class-properties plugin to its build, but ember-cli-babel provides these by default now! You can remove the transforms, or the addon that provided them, such as @ember-decorators/babel-transforms."
    package: "ember-cli-babel"
    versions: ">=7.7.3"
    note: "A warning."
  - text: "${parentName} has added the TypeScript transform plugin to its build, but ember-cli-babel provides this by default now when ember-cli-typescript >= 4.0 is installed! You can remove the transform, or the addon that provided it."
    package: "ember-cli-babel"
    versions: ">=7.17.0"
    note: "A warning."
  - text: "${parent} has added the static class block plugin to its build, but ember-cli-babel provides these by default now! You can remove the transforms, or the addon that provided them."
    package: "ember-cli-babel"
    versions: ">=8.2.0"
    note: "A warning."
  - text: "${parentName} has added the decorators and/or class properties plugins to its build, but ember-cli-babel provides these by default now! You can remove the transforms, or the addon that provided them, such as @ember-decorators/babel-transforms. Ember supports the stage 1 decorator spec and transforms, so if you were using stage 2, you'll need to ensure that your decorators are compatible, or convert them to stage 1."
    package: "ember-cli-babel"
    versions: ">=7.7.0 <7.7.3"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Remove `@ember-decorators/babel-transforms`, `@babel/plugin-proposal-decorators`, `@babel/plugin-proposal-class-properties` and `@babel/plugin-transform-typescript` from the addon or app that the message names. If it is from npm, upgrade it. This is a warning, and the build still works.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli-babel: "8.3.2"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli-babel=8.3.2
      npm install --legacy-peer-deps
    files:
      ember-cli-build.js: |
        'use strict';

        const EmberApp = require('ember-cli/lib/broccoli/ember-app');

        module.exports = function (defaults) {
          const app = new EmberApp(defaults, {
            babel: { plugins: [[require.resolve('@babel/plugin-proposal-decorators'), { legacy: true }]] },
          });

          return app.toTree();
        };
    run: npx ember build --environment=development
---

`ember-cli-babel` brings these plugins since 7.7. Two copies can compile a decorator twice.
