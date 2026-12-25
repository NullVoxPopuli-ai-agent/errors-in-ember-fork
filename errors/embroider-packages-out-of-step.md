---
title: "The `@embroider` packages have different major versions"
stage: build
messages:
  - text: "SyntaxError: Named export 'ModuleRequest' not found. The requested module '@embroider/core' is a CommonJS module, which may not support all module.exports as named exports."
    package: "@embroider/vite"
    note: "Reproduced with @embroider/vite 1.8.6 and @embroider/core 3.5.10."
  - text: "The requested module '@embroider/core' does not provide an export named 'ModuleRequest'"
    package: "@embroider/vite"
    note: "The same mismatch, in the words of a newer Node.js. Seen on Node.js 24 with @embroider/vite 1.8.6 and @embroider/core 3.5.10."
  - text: "The requested module '${path}/@embroider/vite/index.mjs' does not provide an export named 'classicEmberSupport'"
    package: "@embroider/vite"
    versions: "<1.0.0"
    note: "`vite.config.mjs` is written for version 1. Reproduced with 0.2.1."
  - text: "Cannot find module '${path}/node_modules/@embroider/core/dist/src/ember-html.js'"
    package: "@embroider/compat"
    versions: "<4.0.0"
    note: "`@embroider/compat` 3 with `@embroider/core` 4. The line before it is a `Cleanup error`, which you can ignore. Reproduced with @embroider/compat 3.9.4 and @embroider/core 4.6.11."
fixes:
  - kind: realign-dependencies
    packages:
      "@embroider/core": "^4.6.11"
      "@embroider/compat": "^4.1.30"
      "@embroider/vite": "^1.8.6"
conflicts:
  - packages:
      "@embroider/vite": ">=1.0.0"
      "@embroider/core": "<4.0.0"
  - packages:
      "@embroider/compat": "<4.0.0"
      "@embroider/core": ">=4.0.0"
reproductions:
  - title: "`@embroider/core` and `@embroider/compat` 3"
    packages:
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
  - title: "`@embroider/vite` 0.2"
    packages:
      "@embroider/vite": "0.2.1"
      "@embroider/core": "4.6.11"
      "@embroider/compat": "4.1.30"
      vite: "8.4.6"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=4.12.3 devDependencies.ember-source=3.28.12
      echo '{{outlet}}' > app/templates/application.hbs
      npm install
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6
    run: |
      npm install --legacy-peer-deps --save-dev @embroider/vite@0.2.1
      npx vite build
  - title: "`@embroider/compat` 3 with `@embroider/core` 4"
    packages:
      "@embroider/compat": "3.9.4"
      "@embroider/core": "4.6.11"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=4.12.3 devDependencies.ember-source=3.28.12
      echo '{{outlet}}' > app/templates/application.hbs
      npm install
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.8.6 @embroider/core@4.6.11 @embroider/compat@4.1.30 vite@8.4.6
    run: |
      npm install --legacy-peer-deps --save-dev @embroider/compat@3.9.4
      npx vite build
related:
  - macro-condition-not-statically-known
  - embroider-compat-babel-subpath-missing
  - vite-migration-step-missing
---

`@embroider/vite` 1 is built on `@embroider/core` 4. Apps that come from `@embroider/webpack` often still have core and compat at version 3.

`@embroider/core`, `@embroider/compat` and `@embroider/vite` depend on each other's internals, so upgrade all three together.
