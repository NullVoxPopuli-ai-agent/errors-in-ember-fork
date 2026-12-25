---
title: "`ember-qunit` and `@ember/test-helpers` are out of step"
stage: build
messages:
  - text: |-
      ember-qunit has the following unmet peerDependencies:

      	* @ember/test-helpers: `${range}`; it was resolved to `${version}`
    package: ember-qunit
    note: "Reproduced with ember-qunit 5.1.5 and 6.2.0. ember-qunit 9.3.0 no longer checks."
  - text: "✕ unmet peer @ember/test-helpers@${range}: found ${version}"
    package: pnpm
fixes:
  - kind: realign-dependencies
    when: You have ember-source 7
    packages:
      "ember-qunit": "^9.2.1"
      "@ember/test-helpers": "^5.8.1"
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
related:
  - npm-eresolve-peer-dependency
  - pnpm-unmet-peer-dependencies
  - ember-cli-cleanup-error
---

`ember-qunit` is built on `@ember/test-helpers`, and each version works with a small range of the other. They are separate packages, so it is easy to upgrade only one. Upgrade both together.
