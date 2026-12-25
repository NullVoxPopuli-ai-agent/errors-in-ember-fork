---
title: "The classic part of a Vite build failed"
stage: build
messages:
  - text: "vite build failed"
    package: "@embroider/vite"
    versions: ">=1.0.0"
  - text: "ember build --watch failed"
    package: "@embroider/vite"
    versions: ">=1.0.0"
  - text: "Could not resolve ember-cli"
    package: "@embroider/vite"
    versions: ">=1.0.3"
  - text: "TypeError: Cannot destructure property 'stack' of 'e' as it is undefined."
    package: vite
    note: "The last error of `vite build`. Reproduced with vite 8.4.6 and @embroider/vite 1.8.6."
fixes:
  - kind: change-config
    steps: |
      Scroll up. The real error is printed before this line, by `ember-cli`. Run only that part to see it alone:

      ```sh
      EMBROIDER_PREBUILD=true npx ember build
      ```

      "Could not resolve ember-cli" means that `ember-cli` is not in your `package.json`. Add it, or remove `classicEmberSupport()` from `vite.config.mjs` if no v1 addon is left.
---

`classicEmberSupport()` runs a small `ember-cli` build for v1 addons before Vite starts.

When `vite build` runs it, `@embroider/vite` tells Vite that the build failed but passes no error along. Vite then crashes while it formats an error that is not there, and prints the message about `stack`.
