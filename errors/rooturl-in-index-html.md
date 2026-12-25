---
title: "`{{rootURL}}` in `index.html` does nothing with Vite"
stage: build
messages:
  - text: "Using {{rootURL}} in ${file} is no longer supported."
    package: "@embroider/vite"
    versions: ">=1.3.0"
    note: "A warning. The next lines list each attribute to change."
fixes:
  - kind: change-code
    steps: |
      Write the paths in `index.html` from `/`:

      ```diff
      -<link rel="manifest" href="{{rootURL}}manifest.webmanifest">
      +<link rel="manifest" href="/manifest.webmanifest">
      ```

      If the app does not live at `/`, set `base` in `vite.config.mjs` to the same folder as `rootURL`. Vite then puts it before each path:

      ```js
      export default defineConfig({
        base: "/app/",
        // …
      });
      ```
reproductions:
  - packages:
      "@embroider/vite": "1.8.6"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 @embroider/vite@1.8.6
    run: |
      sed -i 's|<meta name="description" content="">|<link rel="manifest" href="{{rootURL}}manifest.webmanifest">|' index.html
      pnpm build
related:
  - rooturl-problems
---

ember-cli replaced `{{rootURL}}` when it built `index.html`. Vite reads the file itself and does not know the placeholder, so the link stays broken in the built page. The build passes, so the warning is all that you see.
