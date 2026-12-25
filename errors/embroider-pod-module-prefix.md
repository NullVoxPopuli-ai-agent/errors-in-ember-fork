---
title: "`podModulePrefix` does not start with `modulePrefix`"
stage: build
messages:
  - text: "Your podModulePrefix (${podModulePrefix}) does not start with your app module prefix (${modulePrefix}). Not gonna support that silliness."
    package: "@embroider/core"
    versions: ">=3.0.0"
fixes:
  - kind: change-config
    steps: |
      Make it start with the name of the app, such as `my-app/pods`, and move the folder to match. If you don't use pods, remove `podModulePrefix` from `config/environment.js` and from `app/app.js`.
---

Embroider has to turn a component name into a path in your app. A prefix from another place gives it nothing to look in.
