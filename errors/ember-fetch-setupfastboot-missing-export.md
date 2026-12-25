---
title: "`ember-fetch` does not build with Vite"
stage: build
messages:
  - text: '[MISSING_EXPORT] "setupFastboot" is not exported by "${file}".'
    package: vite
    note: "The file is in `ember-fetch`. Reproduced with ember-fetch 8.1.2 and vite 8.4.6. Installing the addon is enough, but only in a development build, such as the one for `pnpm test`. A production build passes until the app imports `fetch`. With ember-source 7 it then fails on the import of `ember` in the addon."
fixes:
  - kind: migrate-off-addon
    package: ember-fetch
    url: https://rfcs.emberjs.com/id/1065-remove-ember-fetch
    steps: |
      Remove `ember-fetch`, remove `import fetch from "fetch"`, and use the global `fetch`.
affects:
  - packages:
      "ember-fetch": "*"
reproductions:
  - packages:
      ember-fetch: "8.1.2"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-fetch@8.1.2
    run: pnpm vite build --mode development
---

`ember-fetch` picks its files while the classic build runs, so its FastBoot part imports something that isn't there under Vite. Browsers and Node.js have `fetch`, so the addon is not needed.
