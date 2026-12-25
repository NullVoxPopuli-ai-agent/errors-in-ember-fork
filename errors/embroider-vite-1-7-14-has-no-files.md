---
title: "`@embroider/vite` 1.7.14 was published without its code"
stage: build
messages:
  - text: 'Failed to resolve entry for package "@embroider/vite". The package may have incorrect main/module/exports specified in its package.json.'
    package: vite
    note: "With @embroider/vite 1.7.14."
fixes:
  - kind: realign-dependencies
    packages:
      "@embroider/vite": "^1.8.6"
      "@embroider/core": "^4.6.11"
      "@embroider/compat": "^4.1.30"
    steps: |
      1.7.15 also works. If a lockfile keeps 1.7.14, this upgrades it.
affects:
  - packages:
      "@embroider/vite": "1.7.14"
reproductions:
  - packages:
      "@embroider/vite": "1.7.14"
      "@embroider/core": "4.6.8"
      "@embroider/compat": "4.1.26"
      vite: "8.3.2"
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
      npm install --legacy-peer-deps --save-dev @embroider/vite@1.7.14 @embroider/core@4.6.8 @embroider/compat@4.1.26 vite@8.3.2
      npx vite build
related:
  - embroider-packages-out-of-step
---

The npm package of `@embroider/vite` 1.7.14 has no `dist` folder, so there is nothing to import. 1.7.15 came out on the same day, with the files.

The other packages of that release have the same problem: `@embroider/core` 4.6.8, `@embroider/compat` 4.1.26 and `@embroider/macros` 1.21.2.
