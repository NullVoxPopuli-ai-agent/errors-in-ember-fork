---
title: "Embroider gets a virtual file name that it does not know"
stage: build
messages:
  - text: "bug: unexepected @embroider/virtual specifier: ${specifier}"
    package: "@embroider/core"
    versions: ">=4.0.0"
  - text: "bug: unexepected #embroider_compat specifier: ${specifier}"
    package: "@embroider/core"
    versions: ">=3.0.0 <4.0.0"
fixes:
  - kind: change-config
    when: "`app.css` has `@import` lines, for example with Tailwind"
    steps: |
      Load your CSS from a real file in `index.html`, not from `/@embroider/virtual/app.css`:

      ```diff
      -<link rel="stylesheet" href="/@embroider/virtual/app.css" />
      +<link rel="stylesheet" href="/app/styles/app.css" />
      ```

      For Tailwind, follow its instructions for Vite. Keep `vendor.css` if an addon needs it.
related:
  - embroider-vite-optimize-deps
links:
  - title: "embroider-build/embroider issue 2715"
    url: https://github.com/embroider-build/embroider/issues/2715
---

In the virtual `app.css`, a relative `@import "./home/all.css"` becomes `@embroider/virtual/home/all.css`, which does not exist. The spelling "unexepected" is in the message itself.

If the styles are still missing, look for `ember-cli-head`. In the report, it removed the `<link>` tag from the page.
