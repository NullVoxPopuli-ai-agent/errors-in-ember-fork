---
title: "`app.import` of a font or an image fails in the Vite build"
stage: build
messages:
  - text: "ENOENT: no such file or directory, lstat '${path}/node_modules/.embroider/rewritten-packages/@embroider/synthesized-vendor${file}'"
    package: "@embroider/vite"
fixes:
  - kind: change-config
    steps: |
      Remove the `app.import` from `ember-cli-build`, and copy the files to `public/`:

      ```shell
      cp -r node_modules/open-iconic/font/fonts public/fonts
      ```

      If only a stylesheet uses the file, import that stylesheet in `app/app.js` instead. Vite then adds the files it needs.
reproductions:
  - packages:
      ember-source: "7.5.0"
      vite: "8.4.6"
      "@embroider/vite": "1.8.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 open-iconic@1.1.1 vite@8.4.6 @embroider/vite@1.8.6
      sed -i "s|return compatBuild|app.import('node_modules/open-iconic/font/fonts/open-iconic.ttf', { destDir: 'fonts' });\n  return compatBuild|" ember-cli-build.mjs
    run: pnpm build
related:
  - cli-app-import-problems
---

`app.import` with a file that is not JavaScript or CSS asks Embroider to copy it. The Vite plugin puts the full path of the file behind the path of its own folder, and that file does not exist.
