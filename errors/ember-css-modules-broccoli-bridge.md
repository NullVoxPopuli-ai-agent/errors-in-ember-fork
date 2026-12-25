---
title: "`ember-css-modules` does not build with Vite"
stage: build
messages:
  - text: "BroccoliBridge placeholder 'modules' was never fulfilled."
    package: broccoli-bridge
    note: "Reproduced with ember-css-modules 2.1.0, with `ember-cli-htmlbars` pinned to 7, and with 3.0.0."
fixes:
  - kind: migrate-off-addon
    package: ember-css-modules
    replacement: ember-scoped-css
    steps: |
      Install `ember-scoped-css`, and move each style module to a `<style scoped>` block in its template. ember-upgrade does this in its `ember-css-modules` stage.
reproductions:
  - packages:
      ember-css-modules: "3.0.0"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-css-modules@3.0.0
    run: pnpm vite build
related:
  - template-compiler-of-undefined
---

`ember-css-modules` hooks into the CSS step of the classic build. With Embroider that step never runs, so the addon waits for files that don't come.
