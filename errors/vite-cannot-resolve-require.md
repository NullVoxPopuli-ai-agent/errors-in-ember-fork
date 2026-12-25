---
title: "An addon uses the AMD `require`, which Vite does not have"
stage: build
messages:
  - text: '[vite]: Rolldown failed to resolve import "require" from "${path}".'
    package: vite
    versions: ">=8.0.0"
    note: "In `vite build`."
  - text: 'Failed to resolve import "require" from "node_modules/.vite/deps/${file}". Does the file exist?'
    package: vite
    note: "In the dev server. The page stays empty."
fixes:
  - kind: realign-dependencies
    when: "The path has `ember-load-initializers`"
    packages:
      "ember-load-initializers": "^3.0.1"
    steps: |
      Version 3 asks for ember-source 5, but it also works with 3.28 and 4.12. npm refuses to install that, so tell it to use your version, in `package.json`:

      ```json
      "overrides": {
        "ember-load-initializers": {
          "ember-source": "$ember-source"
        }
      }
      ```
  - kind: realign-dependencies
    when: "The path has `ember-data` or `@ember-data/adapter`, and you have ember-source 4.12"
    packages:
      "ember-data": "~4.12.8"
      "@ember/string": "^3.1.1"
  - kind: realign-dependencies
    when: "The path has `ember-data`, and you have ember-source 3.28"
    packages:
      "ember-data": "~5.3.13"
    steps: |
      An app with ember-data 5.3 builds and starts on ember-source 3.28, but that is far from the version you had. Go through the ember-data deprecations of 4.x first, or upgrade ember-source to 4.12 before you move to Vite.
  - kind: realign-dependencies
    when: "The path has `@ember/test-helpers`"
    packages:
      "@ember/test-helpers": "^5.8.1"
      "ember-qunit": "^9.3.0"
conflicts:
  - packages:
      ember-load-initializers: "<3.0.0"
      "@embroider/vite": ">=1.0.0"
  - packages:
      ember-data: ">=3.28.0 <4.12.0"
      "@embroider/vite": ">=1.0.0"
  - packages:
      "@ember/test-helpers": ">=2.0.0 <3.0.0"
      "@embroider/vite": ">=1.0.0"
reproductions:
  - title: "`ember-load-initializers` 2"
    packages:
      ember-load-initializers: "2.1.2"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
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
      npm install --legacy-peer-deps --save-dev ember-load-initializers@2.1.2 ember-source@3.28.12
      npx vite build
  - title: "`ember-data` 3.28"
    packages:
      ember-data: "3.28.13"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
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
      npm install --legacy-peer-deps --save-dev ember-data@3.28.13 ember-source@3.28.12
      npx vite build
  - title: "`@ember/test-helpers` 2"
    packages:
      "@ember/test-helpers": "2.9.6"
      ember-qunit: "6.2.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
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
      npm install --legacy-peer-deps --save-dev @ember/test-helpers@2.9.6 ember-qunit@6.2.0 ember-source@3.28.12
      npx vite build --mode development
related:
  - vite-codemod-dependencies-do-not-install
  - ember-data-native-array-missing-export
  - ember-cli-mirage-does-not-build
---

In a classic build, every module goes through `loader.js`, and an addon can import its `require` function to look modules up by name. A Vite app has only real ES modules, so there is nothing called `require` to import.

These versions still do it: `ember-load-initializers` 2, `ember-data` 3.28 and 4.4, `@ember-data/adapter` 4.6 to 4.11, and `@ember/test-helpers` 2 and 3.3.
