---
title: "An addon asks to be removed from `package.json`"
stage: build
messages:
  - text: "ember-getowner-polyfill is not required for Ember 2.3.0 and later, please remove from your `package.json`."
    package: "ember-getowner-polyfill"
    versions: ">=1.1.0"
  - text: "ember-cli-htmlbars-inline-precompile is no longer needed with ember-cli-htmlbars versions 4.0.0 and higher, please remove it from `${path}`"
    package: "ember-cli-htmlbars"
    versions: ">=4.0.0 <7.0.0"
fixes:
  - kind: migrate-off-addon
    package: "ember-getowner-polyfill"
    steps: |
      Uninstall it. For ember-getowner-polyfill, also change the imports:

      ```diff
      -import getOwner from "ember-getowner-polyfill";
      +import { getOwner } from "@ember/owner";
      ```

      Before ember-source 4.10, import from `@ember/application`. For the other addon, import `hbs` from `ember-cli-htmlbars`.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-getowner-polyfill: "3.0.2"
    project: |
      npx --yes ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-getowner-polyfill@3.0.2
    run: npx ember build
  - title: "`ember-cli-htmlbars-inline-precompile`"
    packages:
      ember-source: "4.12.4"
    project: |
      npx --yes ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-cli-htmlbars-inline-precompile@3
    run: npx ember build
related:
  - getowner-setowner-missing-from-ember-owner
---

ember-source and ember-cli-htmlbars do the work of these addons now. The build goes on, but old addons like these also bring in an old ember-cli-babel, which causes other errors later.
