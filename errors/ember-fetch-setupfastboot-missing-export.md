---
title: "`ember-fetch` does not build with Vite"
stage: build
messages:
  - text: '[MISSING_EXPORT] "setupFastboot" is not exported by "${file}".'
    package: vite
    note: "The file is in `ember-fetch`. Reproduced with ember-fetch 8.1.2 and vite 8.4.6. Installing the addon is enough."
fixes:
  - kind: migrate-off-addon
    package: ember-fetch
    url: https://rfcs.emberjs.com/id/1065-remove-ember-fetch
    steps: |
      Remove `ember-fetch`, remove `import fetch from "fetch"`, and use the global `fetch`.
---

`ember-fetch` picks its files while the classic build runs, so its FastBoot part imports something that isn't there under Vite. Browsers and Node.js have `fetch`, so the addon is not needed.
