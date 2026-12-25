---
title: "`@embroider/vite` and `@embroider/core` have different major versions"
stage: build
messages:
  - text: "SyntaxError: Named export 'ModuleRequest' not found. The requested module '@embroider/core' is a CommonJS module, which may not support all module.exports as named exports."
    package: "@embroider/vite"
    note: "Reproduced with @embroider/vite 1.8.6 and @embroider/core 3.5.10."
fixes:
  - kind: realign-dependencies
    packages:
      "@embroider/core": "^4.6.11"
      "@embroider/compat": "^4.1.30"
      "@embroider/vite": "^1.8.3"
reproductions:
  - packages:
      "@embroider/core": "3.5.10"
      "@embroider/compat": "3.9.4"
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6 @embroider/core@3.5.10 @embroider/compat@3.9.4
    run: pnpm vite build
---

`@embroider/vite` 1 is built on `@embroider/core` 4. Apps that come from `@embroider/webpack` often still have core and compat at version 3.
