---
title: ember-cli reports a cleanup error before the real error
stage: build
messages:
  - text: |-
      Cleanup error.
      Cannot read properties of undefined (reading 'cleanup')
    package: ember-cli
    note: "Reproduced with ember-cli 4.12.3, 5.12.0, 6.10.3 and 7.5.0."
    source: https://github.com/ember-cli/ember-cli/blob/main/lib/models/builder.js
fixes:
  - kind: change-code
    steps: |
      Ignore this error. Read the next one in the output, after the `ENV Summary` block, and fix that.
reproductions:
  - packages:
      ember-svg-jar: "2.7.1"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-svg-jar@2.7.1
    run: pnpm vite build
related:
  - embroider-vite-prebuild-failed
  - template-compiler-of-undefined
  - ember-qunit-unmet-peer-dependencies
---

Something failed while ember-cli was setting up the build, often in an addon's `init` or `included` hook. ember-cli then cleans up a builder that was never made, and that fails as well. It prints the cleanup error first, so it looks like the cause.
