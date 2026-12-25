---
title: The app has Babel 8, and its Babel plugins need Babel 7
stage: build
messages:
  - text: 'Requires Babel "^7.0.0-0", but was loaded with "${version}".'
    package: "@babel/core"
    note: "Reproduced with @babel/core 8.1.9 in a new ember-source 7.5 Vite app."
fixes:
  - kind: realign-dependencies
    packages:
      "@babel/core": "^7.29.17"
reproductions:
  - packages:
      "@babel/core": "8.1.9"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 @babel/core@8.1.9
    run: pnpm vite build
---

The Ember app blueprint uses Babel 7, with plugins of the same major version. Dependency update bots often offer `@babel/core` 8 by itself.
