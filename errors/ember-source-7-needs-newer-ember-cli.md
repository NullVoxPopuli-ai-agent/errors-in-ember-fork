---
title: "ember-cli is too old for ember-source 7"
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'debug')"
    package: ember-cli
    versions: "<7.0.0"
    note: "In a classic build, with ember-source 7.0.0 or newer. The stack trace has `EmberApp._initVendorFiles`. Reproduced with ember-cli 4.12.3, 5.12.0 and 6.10.3."
fixes:
  - kind: realign-dependencies
    when: The app stays on the classic build
    packages:
      "ember-cli": "~7.5.0"
      "ember-source": "~7.5.0"
      "ember-cli-htmlbars": "^7.0.1"
      "ember-qunit": "^9.2.1"
      "@ember/test-helpers": "^5.8.1"
      "@glimmer/component": "^2.2.1"
      "ember-resolver": "^13.2.0"
      "ember-load-initializers": "^3.0.1"
      "ember-page-title": "^9.1.0"
    steps: |
      Pin `@ember/test-waiters` to `^4.1.2` for the whole tree, and call `loadTests()` in `tests/test-helper.js`. A new ember-cli 5.12 app built and passed its tests with these versions, after `ember-data` and `ember-fetch` were removed.
  - kind: realign-dependencies
    when: You are not ready for ember-source 7
    packages:
      "ember-source": "~6.12.0"
    steps: |
      ember-source 6.12 works with ember-cli 5.12.
conflicts:
  - packages:
      ember-cli: "<7.0.0"
      ember-source: ">=7.0.0"
    without: ["@embroider/vite"]
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-cli: "5.12.0"
    project: |
      pnpm dlx ember-cli@5.12.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 ember-cli@5.12.0
    run: pnpm ember build
related:
  - ember-cli-cleanup-error
  - ember-qunit-no-tests-were-run
  - template-compiler-of-undefined
---

Before 7.0.0, ember-source had one large file for each environment, such as `ember.debug.js`, and ember-cli put it in `vendor.js`. ember-source 7 has only separate modules, so the paths that ember-cli asks for don't exist.
