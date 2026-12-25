---
title: "`ember-qunit` 9 loads Ember's test adapter too early for ember-source 4.5 and older"
stage: test
messages:
  - text: "Class extends value #<Object> is not a constructor or null"
    package: ember-qunit
    versions: ">=9.0.4"
    note: "With ember-source older than 4.6.0. The rest of the line names `ember-qunit/dist/adapter.js`. Reproduced with ember-qunit 9.3.0 on ember-source 3.28.12 and 4.0 to 4.5."
fixes:
  - kind: pin-dependency
    when: You can't upgrade Ember yet
    package: "@ember/test-waiters"
    version: "3.1.0"
    steps: |
      Tests passed with this pin on ember-source 3.28 to 4.5, with ember-qunit 9.3.0 and `@ember/test-helpers` 5.8.1.
  - kind: realign-dependencies
    when: You can upgrade Ember
    packages:
      ember-source: ">=4.6.0"
affects:
  - packages:
      "ember-source": "<4.6.0"
conflicts:
  - packages:
      ember-qunit: ">=9.0.4"
      "@ember/test-waiters": ">=4.0.0"
      ember-source: "<4.6.0"
reproductions:
  - packages:
      ember-qunit: "9.3.0"
      ember-source: "4.4.5"
      ember-cli: "6.4.0"
      "@ember/test-waiters": "4.1.2"
    project: |
      npx --yes ember-cli@6.4.0 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-source=4.4.5
      echo '{{outlet}}' > app/templates/application.hbs
      npm install --legacy-peer-deps
    run: |
      npx ember test
related:
  - ember-qunit-no-tests-were-run
  - ember-qunit-unmet-peer-dependencies
---

Up to ember-source 4.5, the module `@ember/test/adapter` is empty until something uses `Ember.Test`. `@ember/test-waiters` 3 loads the `ember` module before ember-qunit needs the adapter, so the error doesn't happen with it. Version 4 no longer loads it.
