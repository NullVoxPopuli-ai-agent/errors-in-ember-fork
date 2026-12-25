---
title: "An old ember-concurrency does not work with this ember-source"
stage: runtime
messages:
  - text: "alias is not a function"
    package: "ember-concurrency"
    versions: "<2.0.0"
    note: "A `TypeError`, with ember-source 4.0 or newer."
  - text: "Ember._setComputedDecorator is not a function"
    package: "ember-concurrency"
    versions: ">=0.9.0 <0.10.0"
    note: "A `TypeError`. Seen with ember-source 3.20 and newer."
  - text: "A computed property key must be a string, you passed undefined undefined"
    package: "ember-source"
    note: "An assertion, with ember-concurrency 0.8 or older. Seen with ember-source 3.10 and 3.12."
  - text: "Spread syntax requires ...iterable[Symbol.iterator] to be a function"
    package: "ember-concurrency"
    versions: "<0.9.0"
    note: "A `TypeError`. Seen with ember-source 3.16 to 3.24."
fixes:
  - kind: upgrade-addon
    when: "The app has ember-source 6.11 or older"
    package: "ember-concurrency"
    version: "^2.3.7"
    steps: |
      Your tasks can stay as they are. Version 2 still has `task(function* () {})`, and worked with ember-source 3.4 to 6.11 in classic builds. It needs ember-cli-babel 7.
  - kind: upgrade-addon
    when: "The app has ember-source 7"
    package: "ember-concurrency"
    version: "^5.3.1"
    url: "https://ember-concurrency.com/docs/v4-upgrade"
    steps: |
      Change every task to `task(async () => {})`, and add the Babel plugin.
affects:
  - packages:
      ember-concurrency: "<2.0.0"
conflicts:
  - packages:
      ember-concurrency: "<2.0.0"
      ember-source: ">=4.0.0"
  - packages:
      ember-concurrency: "<0.10.0"
      ember-source: ">=3.20.0"
  - packages:
      ember-concurrency: "<0.9.0"
      ember-source: ">=3.10.0"
reproductions:
  - title: "Version 1 with Ember 4"
    packages:
      ember-source: "4.12.4"
      ember-concurrency: "1.3.0"
    project: |
      npx --yes ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@1.3.0
    files:
      app/components/save.js: |
        import Component from '@ember/component';
        import { task } from 'ember-concurrency';

        export default Component.extend({
          run: task(function* () {
            yield Promise.resolve();
          }),
        });
      app/components/save.hbs: |
        <button type="button" onclick={{perform run}}>Save</button>
      app/templates/application.hbs: |
        <Save />
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "Version 0.8 with Ember 3.24"
    packages:
      ember-source: "3.24.7"
      ember-concurrency: "0.8.27"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.24.7
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@0.8.27
    files:
      app/components/save.js: |
        import Component from '@ember/component';
        import { task } from 'ember-concurrency';

        export default Component.extend({
          run: task(function* () {
            yield Promise.resolve();
          }),
        });
      app/components/save.hbs: |
        <button type="button" onclick={{perform run}}>Save</button>
      app/templates/application.hbs: |
        <Save />
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "Version 0.9 with Ember 3.24"
    packages:
      ember-source: "3.24.7"
      ember-concurrency: "0.9.0"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.24.7
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-concurrency@0.9.0
    files:
      app/components/save.js: |
        import Component from '@ember/component';
        import { task } from 'ember-concurrency';

        export default Component.extend({
          run: task(function* () {
            yield Promise.resolve();
          }),
        });
      app/components/save.hbs: |
        <button type="button" onclick={{perform run}}>Save</button>
      app/templates/application.hbs: |
        <Save />
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - ember-is-not-defined
  - ember-concurrency-needs-ember-3-27
  - importing-from-the-ember-barrel-file
---

Versions before 2.0.0 are built on private parts of Ember's computed properties, and Ember changed those in 3.10, 3.20 and 4.0.

What worked in classic builds:

| ember-concurrency | ember-source |
| ----------------- | ------------ |
| 0.8               | up to 3.8    |
| 0.9               | up to 3.16   |
| 0.10 to 1.3       | up to 3.28   |
| 2.0 to 4.0        | up to 6.11   |
| 5                 | 3.27 to 7.5  |
