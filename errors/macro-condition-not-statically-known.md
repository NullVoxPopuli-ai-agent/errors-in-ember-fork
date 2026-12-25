---
title: "`@ember/test-helpers` is too new for the installed Embroider"
stage: build
messages:
  - text: "${path}/@ember/test-helpers/dist/${file}: the first argument to macroCondition must be statically known"
    package: "@embroider/macros"
    versions: "<1.19.0"
    note: "With `@ember/test-helpers` 5.5.0 or newer. The code below it has `macroCondition(appEmberSatisfies(...))`."
fixes:
  - kind: realign-dependencies
    when: You can upgrade Embroider
    packages:
      "@embroider/vite": "^1.8.6"
      "@embroider/core": "^4.6.11"
      "@embroider/compat": "^4.1.30"
    steps: |
      `@embroider/compat` 4.1.6 is the oldest one that works, together with `@embroider/core` 4.2.3 and `@embroider/vite` 1.2.3.
  - kind: realign-dependencies
    when: You have to keep the older Embroider
    packages:
      "@ember/test-helpers": "~5.4.1"
conflicts:
  - packages:
      "@ember/test-helpers": ">=5.5.0"
      "@embroider/compat": ">=4.0.0 <4.1.6"
reproductions:
  - packages:
      "@ember/test-helpers": "5.8.1"
      "@embroider/compat": "4.1.1"
      "@embroider/core": "4.1.2"
      "@embroider/vite": "1.1.6"
      vite: "7.0.5"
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
      npm install --legacy-peer-deps --save-dev @ember/test-helpers@5.8.1 @embroider/compat@4.1.1 @embroider/core@4.1.2 @embroider/vite@1.1.6 vite@7.0.5 ember-source@3.28.12
      npx vite build --mode development
related:
  - macro-condition-not-static
  - embroider-compat-babel-subpath-missing
  - embroider-packages-out-of-step
  - ember-qunit-unmet-peer-dependencies
---

`macroCondition` runs while the app builds, so the build has to know every function inside it. `appEmberSatisfies` is new in `@embroider/macros` 1.19. `@ember/test-helpers` uses it since 5.5.0, but does not list `@embroider/macros` as a dependency, so no package manager warns about the mismatch.

`@embroider/compat` brings its own exact version of `@embroider/macros`. Upgrading `@embroider/macros` in the app alone does not change that copy.
