---
title: "The `outputPaths` build option is deprecated"
stage: build
messages:
  - text: "Using the `outputPaths` build option is deprecated, as output paths will no longer be predetermined under Embroider."
    package: "ember-cli"
    versions: ">=5.3.0 <6.3.0"
    note: "A deprecation warning, with the id `ember-cli.outputPaths-build-option`."
  - text: "Style file cannot have the name of the application - ${name}"
    package: "ember-cli"
    versions: ">=0.2.7 <3.1.0"
fixes:
  - kind: change-config
    steps: |
      Remove `outputPaths` from `ember-cli-build.js`. To get more than one stylesheet, import each from the app's JavaScript, or link it in `index.html` with Vite.

      Links to `assets/<app>.js` from outside of the app have to read the real name from the built `index.html`.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-cli.outputPaths-build-option
---

With Vite, the bundler chooses the names of the files.
