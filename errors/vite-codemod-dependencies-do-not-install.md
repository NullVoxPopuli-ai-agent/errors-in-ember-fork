---
title: "npm can't install what `ember-vite-codemod` adds to an older app"
stage: install
messages:
  - text: 'npm error peer ember-source@">= 5" from ember-load-initializers@${version}'
    package: npm
    note: "Part of an `ERESOLVE` error, on ember-source 3.28 or 4."
  - text: 'npm error peer @ember/string@"^3.0.1" from ember-data@${version}'
    package: npm
    note: "Part of an `ERESOLVE` error, with ember-data 4.11 or 4.12."
fixes:
  - kind: change-config
    when: "The message is about `ember-load-initializers`"
    steps: |
      Version 3 works with ember-source 3.28 and 4.12, although it asks for 5. Tell npm to use your version, in `package.json`:

      ```json
      "overrides": {
        "ember-load-initializers": {
          "ember-source": "$ember-source"
        }
      }
      ```

      Don't go back to `ember-load-initializers` 2. That one installs, but does not build with Vite.
  - kind: realign-dependencies
    when: "The message is about `@ember/string`"
    packages:
      "@ember/string": "^3.1.1"
      "ember-data": "~4.12.8"
    steps: |
      ember-data 4.11 installs with this too, but does not build with Vite.
affects:
  - packages:
      "ember-source": "<5.0.0"
reproductions:
  - packages:
      ember-vite-codemod: "1.9.0"
      ember-source: "3.28.12"
      ember-load-initializers: "3.0.1"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm pkg delete devDependencies.ember-data devDependencies.ember-fetch devDependencies.ember-welcome-page
      npm pkg set devDependencies.ember-cli=4.12.3 devDependencies.ember-source=3.28.12
      npm install
    run: |
      npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
      npm install
related:
  - npm-eresolve-peer-dependency
  - vite-codemod-requirements
  - vite-cannot-resolve-require
---

The codemod supports ember-source 3.28 and newer, but it adds the newest version of every package. Some of those ask for ember-source 5 or for a different version of another package. npm stops at that. pnpm only prints a warning.
