---
title: "`ember-cli-sass` has no Sass compiler"
stage: build
messages:
  - text: "Could not find the default SASS implementation. Run the default blueprint:"
    package: ember-cli-sass
    note: "Reproduced with 11.0.1."
fixes:
  - kind: change-config
    steps: |
      Add `sass` to `devDependencies`. The app also needs `app/styles/app.scss`, in place of `app.css`.
  - kind: migrate-off-addon
    when: The app uses Vite
    package: ember-cli-sass
    replacement: sass
    steps: |
      Vite compiles Sass by itself when `sass` is installed. Import the file in `app/app.ts` or `app/app.js`, such as `import "./styles/app.scss"`.
reproductions:
  - packages:
      ember-cli-sass: "11.0.1"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 ember-cli-sass@11.0.1
    run: pnpm vite build
---

`ember-cli-sass` does not come with a compiler. It looks for the `sass` package in the app.
