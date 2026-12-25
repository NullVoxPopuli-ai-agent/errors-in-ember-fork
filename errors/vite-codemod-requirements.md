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
      "ember-source=>": "3.28.0"
      "ember-cli=>": "4.12.0"
    steps: |
      Upgrade in your classic build first, and run the codemod again. `ember-cli` can be newer than `ember-source`.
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
      ember-source: "2.18.2"
      ember-vite-codemod: "0.17.0"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2
      npm install --legacy-peer-deps
    run: npx -y ember-vite-codemod@0.17.0 --skip-git
---

The codemod checks for what is known to fail with Vite, so that you find it in a build that still works.
