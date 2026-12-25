---
title: "`ember-vite-codemod` stops before it changes anything"
stage: build
messages:
  - text: "ember-source ${emberSource} (< 3.28) was detected. Vite support is available from Ember 3.28 onwards."
    package: "ember-vite-codemod"
    versions: ">=0.15.0"
  - text: "ember-cli ${emberCli} (< 4.12) was detected. Vite support requires at least ember-cli 4.12. You can update ember-cli independently of ember-source, Vite support is available from ember-source 3.28 onwards."
    package: "ember-vite-codemod"
    versions: ">=0.15.0"
  - text: "Detected unsupported dependencies"
    package: "ember-vite-codemod"
    versions: ">=0.17.0"
  - text: |-
      Your app contains a dependency to ember-fetch. ember-fetch behaves a way that is incompatible with modern JavaScript tooling, including building with Vite.
      Please remove ember-fetch dependency then run this codemod again. Check out https://rfcs.emberjs.com/id/1065-remove-ember-fetch to see recommended alternatives.
    package: "ember-vite-codemod"
    note: 'Seen with 1.9.0. Printed under "Detected unsupported dependencies".'
  - text: "Unexpected modulePrefix mismatch! package.json#name is ${packageJSONName}, but modulePrefix is ${modulePrefix}. These two values should match"
    package: "ember-vite-codemod"
    versions: ">=0.10.0"
  - text: "${addon} latest version is a v2 addon, we highly recommend that you update it before running this codemod again. Sometimes Embroider can auto-fix v1 addons, but it's usually better to upgrade."
    package: "ember-vite-codemod"
    versions: ">=0.1.0 <0.17.0"
  - text: '"${addon}" latest version is a v2 addon, we highly recommend that you update it before running this codemod again. Sometimes Embroider can auto-fix v1 addons, but it''s usually better to upgrade.'
    package: "ember-vite-codemod"
    versions: ">=0.17.0 <1.4.0"
  - text: "${addon} is a v1 addon that cannot be updated to v2 format. Sometimes Embroider can auto-fix v1 addons, but the success is not guarantee for every addon. If you notice an issue, consider removing this dependency, or contributing to the addon to make it v2."
    package: "ember-vite-codemod"
    versions: ">=0.1.0 <0.17.0"
    note: "A warning."
  - text: '"${addon}" is a v1 addon that cannot be updated to v2 format. Sometimes Embroider can auto-fix v1 addons, but the success is not guarantee for every addon. If you notice an issue, consider removing this dependency, or contributing to the addon to make it v2.'
    package: "ember-vite-codemod"
    versions: ">=0.17.0 <1.4.0"
    note: "A warning."
  - text: "${addon} latest version is no longer an ember-addon but a basic npm package, we highly recommend that you update it before running this codemod again. Sometimes Embroider can auto-fix v1 addons, but it's usually better to upgrade."
    package: "ember-vite-codemod"
    versions: ">=0.1.0 <0.17.0"
  - text: '"${addon}" latest version is no longer an ember-addon but a basic npm package, we highly recommend that you update it before running this codemod again. Sometimes Embroider can auto-fix v1 addons, but it''s usually better to upgrade.'
    package: "ember-vite-codemod"
    versions: ">=0.17.0 <1.4.0"
fixes:
  - kind: realign-dependencies
    when: "The message is about a version"
    packages:
      "ember-source": ">=3.28.0"
      "ember-cli": ">=4.12.0"
    steps: |
      Upgrade in your classic build first, and run the codemod again. `ember-cli` can be newer than `ember-source`.

      Stay below ember-cli 5 while you are on ember-source 3.28.
  - kind: migrate-off-addon
    when: "The message is about `ember-fetch`"
    package: ember-fetch
    url: https://rfcs.emberjs.com/id/1065-remove-ember-fetch
    steps: |
      Remove `ember-fetch` and every `import fetch from "fetch"`, and use the global `fetch`.
  - kind: change-config
    when: "The message lists addons"
    steps: |
      Upgrade the ones that have a v2 version. To go on without that, pass `--skip-v2-addon`.
  - kind: change-config
    when: "The message is about `modulePrefix`"
    steps: |
      Make `name` in `package.json` the same as `modulePrefix` in `config/environment.js`.
reproductions:
  - packages:
      ember-vite-codemod: "1.9.0"
      ember-source: "3.28.12"
      ember-cli: "3.28.6"
      ember-fetch: "8.1.2"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm --lang en
      cd my-app
      npm install --save-dev ember-source@3.28.12 ember-cli@3.28.6 ember-fetch@8.1.2
    run: npx --yes ember-vite-codemod@1.9.0 --skip-git
related:
  - bower-dependencies-is-not-a-function
  - ember-cli-build-promise-not-a-broccoli-node
  - vite-codemod-dependencies-do-not-install
  - vite-migration-step-missing
---

The codemod checks for what is known to fail with Vite, so that you find it in a build that still works.
