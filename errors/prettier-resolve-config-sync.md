---
title: "`eslint-plugin-prettier` is too old for Prettier 3"
stage: lint
messages:
  - text: "prettier.resolveConfig.sync is not a function"
    package: "eslint-plugin-prettier"
    versions: "<5.0.0"
fixes:
  - kind: realign-dependencies
    packages:
      "prettier": "^3.0.0"
      "eslint-plugin-prettier": "^5.0.0"
links:
  - title: "ember-cli/ember-cli issue 10312"
    url: https://github.com/ember-cli/ember-cli/issues/10312
---

Prettier 3 has no synchronous functions. `eslint-plugin-prettier` 3 and 4 call one of them.
