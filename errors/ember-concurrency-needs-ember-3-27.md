---
title: "ember-concurrency 5 needs ember-source 3.27 or newer"
stage: runtime
messages:
  - text: "Could not find module `@ember/-internals/error-handling` imported from `${module}`"
    package: "loader.js"
    note: "The module is one of ember-concurrency, such as `ember-concurrency/async-arrow-runtime`."
fixes:
  - kind: pin-dependency
    when: "The app stays on its version of Ember"
    package: "ember-concurrency"
    version: "^4.0.6"
    steps: |
      Version 4 also has `task(async () => {})`, and needs the same Babel plugin. It worked with ember-source 3.16.
  - kind: realign-dependencies
    when: "The app can upgrade"
    packages:
      ember-source: "~3.28.12"
affects:
  - packages:
      ember-concurrency: ">=5.0.0"
conflicts:
  - packages:
      ember-concurrency: ">=5.0.0"
      ember-source: "<3.27.0"
reproductions:
  - packages:
      ember-source: "3.24.7"
      ember-concurrency: "5.3.1"
      ember-auto-import: "2.10.0"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.24.7
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@5.3.1 ember-auto-import@2.10.0 webpack@5.114.3
    files:
      app/components/save.js: |
        import Component from '@glimmer/component';
        import { task } from 'ember-concurrency';

        export default class Save extends Component {
          run = task(async () => {});
        }
      app/components/save.hbs: |
        Save
      app/templates/application.hbs: |
        <Save />
    run: |
      sed -i "s|// Add options here|babel: { plugins: [require.resolve('ember-concurrency/async-arrow-task-transform')] },|" ember-cli-build.js
      npx ember serve
    result: Open the page, and look at the browser console.
related:
  - ember-concurrency-too-old-for-ember-source
---

Until version 4, ember-concurrency got Ember's error handler from the global `Ember`. Version 5 imports it from a private module of ember-source, which addons can't import before 3.27. ember-concurrency has no peer dependency on ember-source since 4.0.4, so npm and pnpm do not warn.
