---
title: "ember-data 4.8 or 4.12 does not build on ember-source 3.28 with Vite"
stage: build
messages:
  - text: '[MISSING_EXPORT] "NativeArray" is not exported by "${path}/ember-source/@ember/array/index.js".'
    package: rolldown
    note: "Reproduced with ember-source 3.28.12, on Vite 8."
fixes:
  - kind: realign-dependencies
    when: You can upgrade Ember
    packages:
      "ember-source": "~4.12.4"
      "ember-data": "~4.12.8"
      "@ember/string": "^3.1.1"
  - kind: realign-dependencies
    when: The app has to stay on ember-source 3.28
    packages:
      "ember-data": "~5.3.13"
    steps: |
      An app with ember-data 5.3 builds and starts on ember-source 3.28. Its API changed a lot since ember-data 4, so test your models well.
affects:
  - packages:
      "ember-source": "<4.3.0"
      "ember-data": "<5.0.0"
conflicts:
  - packages:
      ember-data: ">=4.8.0 <5.0.0"
      ember-source: "<4.3.0"
      "@embroider/vite": ">=1.0.0"
reproductions:
  - packages:
      ember-data: "4.12.8"
      ember-source: "3.28.12"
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
      npm install --legacy-peer-deps --save-dev ember-data@4.12.8 ember-source@3.28.12
      npx vite build
related:
  - vite-cannot-resolve-require
---

`@ember-data/model` imports `NativeArray` from `@ember/array`. ember-source has that export since 4.3. A classic build does not check exports, but Vite does.
