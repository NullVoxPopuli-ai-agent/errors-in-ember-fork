---
title: "Vite warns about `vendor.js`, `test-support.js` and `app.css` of Embroider"
stage: build
messages:
  - text: '<script src="/@embroider/virtual/${file}.js"> in "${page}" can''t be bundled without type="module" attribute'
    package: "vite"
  - text: '<script src="/testem.js"> in "/tests/index.html" can''t be bundled without type="module" attribute'
    package: "vite"
  - text: "/@embroider/virtual/${file}.css doesn't exist at build time, it will remain unchanged to be resolved at runtime"
    package: "vite"
fixes:
  - kind: change-config
    steps: |
      Nothing is broken. Embroider adds these files to the build itself, and each build of an app from the blueprint prints the warnings.

      Do not add `type="module"`. `vendor.js` has to run as a classic script, before the app.
reproductions:
  - packages:
      ember-source: "7.5.0"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 vite@8.4.6
    run: pnpm build
---

If the build fails, look for another message below these warnings.
