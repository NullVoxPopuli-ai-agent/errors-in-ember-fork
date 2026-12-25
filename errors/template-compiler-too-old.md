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
fixes:
  - kind: realign-dependencies
    packages:
      "ember-source=>": "3.28.0"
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
---

The plugin loads the compiler from `ember-source`. The path and the interface of that file have changed over the years.
