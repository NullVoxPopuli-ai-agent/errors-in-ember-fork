---
title: "`@embroider/vite` can't find `@babel/core`"
stage: build
messages:
  - text: 'Could not load the peerDependency: "@babel/core". Please add "@babel/core" to your project.'
    package: "@embroider/vite"
    versions: ">=1.7.15"
  - text: 'peerDependency "@babel/core" was not loaded. Please add "@babel/core" to your project.'
    package: "@embroider/vite"
    versions: ">=1.7.15"
fixes:
  - kind: change-config
    steps: |
      ```sh
      pnpm add --save-dev @babel/core
      ```
---

`@embroider/vite` compiles with the Babel of your app, so the app has to list it.
