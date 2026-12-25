---
title: "The template compiler plugin does not support this `ember-source`"
stage: build
messages:
  - text: "Unexpected API on ember template compiler. This plugin supports Ember 3.27+."
    package: "babel-plugin-ember-template-compilation"
    versions: ">=2.0.0"
  - text: 'when targetFormat==="wire" you must provide the ember template compiler'
    package: "babel-plugin-ember-template-compilation"
    versions: ">=3.0.0"
  - text: 'when targetFormat==="wire" you must set the compiler or compilerPath option'
    package: "babel-plugin-ember-template-compilation"
    versions: ">=2.2.0 <3.0.0"
  - text: "must provide compilerPath or compiler"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=2.0.0 <2.2.0"
  - text: "didn't find expected source in ${templateCompilerPath}. Maybe we don't support your ember-source version?"
    package: "@embroider/core"
    versions: ">=0.4.0 <2.0.0 || >=2.1.0 <3.0.0"
  - text: "Could not find version string in `${templateCompilerPath}`. Maybe we don't support your ember-source version?"
    package: "@embroider/core"
    versions: ">=0.37.0 <2.0.0 || >=2.1.0 <3.0.0"
  - text: "unable to find @glimmer/syntax methods in ${templateCompilerPath}"
    package: "@embroider/core"
    versions: ">=0.0.12 <0.4.0"
  - text: "Cannot find module '${path}/node_modules/ember-source/dist/prod/packages/dist/ember-template-compiler.js'"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=2.3.0 <3.0.0"
    note: "With ember-source 7.0.0 or newer, and no `compilerPath` option."
  - text: "precompile is not a function"
    package: "babel-plugin-ember-template-compilation"
    versions: "<2.0.0"
    note: "The caller sets `compilerPath`, which this version does not know."
fixes:
  - kind: upgrade-addon
    when: "An app on Vite, with the plugin in its own `devDependencies`"
    package: "babel-plugin-ember-template-compilation"
    version: "^4.0.2"
    steps: |
      Version 3.1 and newer find the compiler of old and new ember-source versions, without `compilerPath`.

      Version 3 is asynchronous, so ESLint needs a change too. See the related entry about Babel being called synchronously.
  - kind: realign-dependencies
    packages:
      "ember-source": ">=3.28.0"
      "babel-plugin-ember-template-compilation": "^4.0.2"
      "ember-cli-htmlbars": "^7.0.1"
    steps: |
      Upgrade the build packages together with `ember-source`. ember-source 7 has no AMD bundle for the compiler, and older plugins look for that file.
  - kind: change-config
    when: "The compiler option is missing"
    steps: |
      In `babel.config.mjs`:

      ```js
      ["babel-plugin-ember-template-compilation", {
        compilerPath: "ember-source/ember-template-compiler/index.js",
        transforms: [...templateCompatSupport()],
      }]
      ```

      `compilerPath` is `ember-source/dist/ember-template-compiler.js` for ember-source 6 and older.
conflicts:
  - packages:
      babel-plugin-ember-template-compilation: ">=2.0.0 <3.0.0"
      ember-source: ">=7.0.0"
    note: "Setting `compilerPath` also solves it."
reproductions:
  - title: Version 2.4 with ember-source 7
    packages:
      babel-plugin-ember-template-compilation: "2.4.1"
      ember-source: "7.5.0"
    project: |
      npx --yes ember-cli@7.5.0 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-source@7.5.0 babel-plugin-ember-template-compilation@2.4.1
    run: npx vite build
  - title: Version 2.2, which has no default for the compiler
    packages:
      babel-plugin-ember-template-compilation: "2.2.0"
      ember-source: "7.5.0"
    project: |
      npx --yes ember-cli@7.5.0 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-source@7.5.0 babel-plugin-ember-template-compilation@2.2.0
    run: npx vite build
  - title: Version 2.0, which has no default for the compiler
    packages:
      babel-plugin-ember-template-compilation: "2.0.0"
      ember-source: "7.5.0"
    project: |
      npx --yes ember-cli@7.5.0 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-source@7.5.0 babel-plugin-ember-template-compilation@2.0.0
    run: npx vite build
  - title: Version 1 in a Vite app
    packages:
      babel-plugin-ember-template-compilation: "1.0.2"
      ember-source: "6.8.4"
    project: |
      npx --yes ember-cli@6.8.0 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-source@6.8.4 babel-plugin-ember-template-compilation@1.0.2
    files:
      app/components/my-button.js: |
        import { hbs } from 'ember-cli-htmlbars';
        import { setComponentTemplate } from '@ember/component';
        import templateOnly from '@ember/component/template-only';

        export default setComponentTemplate(hbs`<button type="button">{{@label}}</button>`, templateOnly());
    run: npx vite build
related:
  - babel-async-plugin-called-synchronously
---

The plugin loads the compiler from `ember-source`. The path and the interface of that file have changed over the years.

With version 3.0 and ember-source 7, `vite build` hung after `transforming...` and printed no error. If your build stops there, upgrade the plugin as well.
