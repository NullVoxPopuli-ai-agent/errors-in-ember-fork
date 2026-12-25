---
title: "`@embroider/compat` 4.0.0 and 4.0.1 don't have `@embroider/compat/babel`"
stage: build
messages:
  - text: |-
      Cannot find module '${path}/node_modules/@embroider/compat/babel' imported from ${path}/babel.config.mjs
      Did you mean to import "@embroider/compat/babel.js"?
    package: "@embroider/compat"
    versions: ">=4.0.0 <4.0.2"
fixes:
  - kind: realign-dependencies
    packages:
      "@embroider/compat": "^4.1.30"
      "@embroider/core": "^4.6.11"
      "@embroider/vite": "^1.8.6"
conflicts:
  - packages:
      "@embroider/compat": ">=4.0.0 <4.0.2"
      "@embroider/vite": ">=1.0.0"
reproductions:
  - packages:
      "@embroider/compat": "4.0.0"
      "@embroider/core": "4.0.0"
      "@embroider/vite": "1.0.0"
      vite: "6.2.5"
      ember-source: "3.28.12"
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
      npm install --legacy-peer-deps --save-dev @embroider/compat@4.0.0 @embroider/core@4.0.0 @embroider/vite@1.0.0 vite@6.2.5 ember-source@3.28.12
      npx vite build --mode development
related:
  - embroider-packages-out-of-step
  - macro-condition-not-statically-known
---

The Babel config of a Vite app imports `@embroider/compat/babel`. The first two releases of `@embroider/compat` 4 have that file, but no `exports` in `package.json` that lets an ES module import it without `.js`. A `babel.config.cjs` is not affected.
