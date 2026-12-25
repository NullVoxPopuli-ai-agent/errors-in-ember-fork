---
title: "`ember-qunit` and `@ember/test-helpers` are out of step"
stage: build
messages:
  - text: |-
      ember-qunit has the following unmet peerDependencies:

      	* @ember/test-helpers: `${range}`; it was resolved to `${version}`
    package: ember-qunit
    versions: ">=5.0.0 <8.0.0"
    note: "Newer versions don't check. The mismatch then only shows up in the package manager."
  - text: |-
      ember-qunit has the following unmet peerDependencies:

      	* @ember/test-helpers: `>=3.0.3`; it was resolved to `${version}`
      	* ember-source: `>=4.0.0`; it was resolved to `${version}`
    package: ember-qunit
    versions: ">=7.0.0 <8.0.0"
    note: "ember-qunit 7 on ember-source 3.28."
  - text: 'peer @ember/test-helpers@">=3.0.3" from ember-qunit@${version}'
    package: npm
    note: "Part of an `ERESOLVE` error, with ember-qunit 7 or newer and `@ember/test-helpers` 2."
  - text: 'peer ember-source@"^4.0.0 || ^5.0.0" from @ember/test-helpers@${version}'
    package: npm
    note: "Part of an `ERESOLVE` error, with `@ember/test-helpers` 3 on ember-source 3.28 or 6."
  - text: "✕ unmet peer @ember/test-helpers@${range}: found ${version}"
    package: pnpm
  - text: |-
      ember-qunit has the following unmet peerDependencies:

      	* qunit: `^2.13.0`; it was resolved to `${version}`
    package: ember-qunit
    versions: ">=5.0.0 <8.0.0"
    note: "With qunit 3, which needs ember-qunit 9.2 or newer, or with qunit 2.12 and older."
fixes:
  - kind: realign-dependencies
    when: You have ember-source 7
    packages:
      "ember-qunit": "^9.2.1"
      "@ember/test-helpers": "^5.8.1"
  - kind: realign-dependencies
    when: You have ember-source 5 or 6
    packages:
      "ember-qunit": "^9.3.0"
      "@ember/test-helpers": "^5.8.1"
    steps: |
      Tested with ember-source 5.4 and 6.4. ember-qunit 9 needs a call to `loadTests()` in `tests/test-helper.js`.
  - kind: realign-dependencies
    when: You have ember-source 4.12
    packages:
      "ember-qunit": "^6.2.0"
      "@ember/test-helpers": "^2.9.3"
  - kind: realign-dependencies
    when: You have ember-source 3.28
    packages:
      "ember-qunit": "^5.1.5"
      "@ember/test-helpers": "^2.9.3"
    steps: |
      `ember-qunit` 6.2 works as well, after an upgrade to `ember-auto-import` 2.
  - kind: realign-dependencies
    when: You have ember-source 3.28 and want the newest ember-qunit
    packages:
      "ember-qunit": "^9.3.0"
      "@ember/test-helpers": "^5.8.1"
      "ember-auto-import": "^2.13.2"
      "webpack": "^5.0.0"
      "ember-cli": "~4.12.2"
    steps: |
      ember-qunit 7 and 8 ask for ember-source 4, but these versions don't. Call `loadTests()` in `tests/test-helper.js`.
affects:
  - packages:
      "ember-qunit": "<9.0.0"
  - packages:
      "@ember/test-helpers": "<3.0.3"
  - packages:
      "ember-qunit": "<9.2.0"
      "qunit": ">=3.0.0"
conflicts:
  - packages:
      ember-qunit: ">=5.0.0 <7.0.0"
      "@ember/test-helpers": ">=3.0.0"
  - packages:
      ember-qunit: ">=7.0.0"
      "@ember/test-helpers": "<3.0.3"
    note: "With ember-qunit 8 or newer, only the install reports it."
  - packages:
      ember-qunit: ">=7.0.0 <8.0.0"
      ember-source: "<4.0.0"
  - packages:
      ember-qunit: ">=5.0.0 <9.2.0"
      qunit: ">=3.0.0"
    note: "With ember-qunit 8 or newer, only the install reports it."
reproductions:
  - title: ember-qunit has the following unmet peerDependencies
    packages:
      "@ember/test-helpers": "5.8.1"
      ember-source: "4.12.4"
      ember-cli: "4.12.3"
    project: |
      pnpm dlx ember-cli@4.12.3 new my-app --skip-npm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@4.12.4 ember-cli@4.12.3 @ember/test-helpers@5.8.1
    run: pnpm ember build
  - title: "unmet peer @ember/test-helpers@"
    packages:
      "@ember/test-helpers": "5.8.1"
      ember-source: "4.12.4"
      ember-cli: "4.12.3"
    project: |
      pnpm dlx ember-cli@4.12.3 new my-app --skip-npm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@4.12.4 ember-cli@4.12.3
    run: "pnpm add --save-dev @ember/test-helpers@5.8.1"
  - title: 'peer @ember/test-helpers@">=3.0.3" from ember-qunit'
    packages:
      npm: "10.9.9"
      ember-qunit: "9.3.0"
      "@ember/test-helpers": "2.9.6"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "ember-qunit": "9.3.0",
            "@ember/test-helpers": "2.9.6"
          }
        }
    run: "npx --yes npm@10.9.9 install"
  - title: 'peer ember-source@"^4.0.0 || ^5.0.0" from @ember/test-helpers'
    packages:
      npm: "10.9.9"
      ember-source: "7.5.0"
      "@ember/test-helpers": "3.3.1"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "ember-source": "7.5.0",
            "@ember/test-helpers": "3.3.1"
          }
        }
    run: "npx --yes npm@10.9.9 install"
related:
  - ember-qunit-no-tests-were-run
  - testem-cannot-detect-test-framework
  - v2-addon-needs-auto-import
  - npm-eresolve-peer-dependency
  - pnpm-unmet-peer-dependencies
  - ember-cli-cleanup-error
---

`ember-qunit` is built on `@ember/test-helpers`, and each version works with a small range of the other. They are separate packages, so it is easy to upgrade only one. Upgrade both together.
