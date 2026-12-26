---
title: "Sass can't find the stylesheet of an addon"
stage: build
messages:
  - text: "[sass] Can't find stylesheet to import."
    package: "sass"
    note: "In a Vite build."
  - text: "Can't find stylesheet to import."
    package: "sass"
fixes:
  - kind: change-config
    steps: |
      Use the path that the addon documents for its current version. It starts with the package name, and has no `app/styles`:

      ```diff
      -@import "ember-power-select/app/styles/ember-power-select";
      +@import "ember-power-select";
      ```

      Look at `exports` and at the `.scss` files in `node_modules/<addon>` if the documentation does not say it.
reproductions:
  - packages:
      ember-source: "7.5.0"
      vite: "8.4.6"
      ember-power-select: "9.0.7"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 vite@8.4.6 sass@1 ember-power-select@9.0.7 ember-basic-dropdown ember-concurrency@5.3.0
      sed -i 's|/@embroider/virtual/app.css|/app/styles/app.scss|; s|/app/styles/app.css|/app/styles/app.scss|' index.html
    files:
      app/styles/app.scss: |
        @import "ember-power-select/app/styles/ember-power-select";
    run: pnpm build
---

`ember-cli-sass` looked in the `app/styles` folder of each addon. Vite does not. It finds a stylesheet by its package name, and v2 addons moved their files as well.
