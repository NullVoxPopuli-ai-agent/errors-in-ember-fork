---
title: "Embroider options from version 3 are still set"
stage: build
messages:
  - text: "You have set 'staticHelpers' on your Embroider options. This setting has been removed and replaced with 'staticInvokables'"
    package: "@embroider/core"
    versions: ">=4.0.0"
  - text: "You have set 'staticComponents' on your Embroider options. This setting has been removed and replaced with 'staticInvokables'"
    package: "@embroider/core"
    versions: ">=4.0.0"
  - text: "You have set 'staticModifiers' on your Embroider options. This setting has been removed and replaced with 'staticInvokables'"
    package: "@embroider/core"
    versions: ">=4.0.0"
  - text: "Setting 'staticComponents' is deprecated. Use 'staticInvokables' instead"
    package: "@embroider/core"
    versions: ">=3.5.10 <4.0.0"
  - text: "Setting 'staticHelpers' is deprecated. Use 'staticInvokables' instead"
    package: "@embroider/core"
    versions: ">=3.5.10 <4.0.0"
  - text: "Setting 'staticModifiers' is deprecated. Use 'staticInvokables' instead"
    package: "@embroider/core"
    versions: ">=3.5.10 <4.0.0"
  - text: "You cannot set `staticHelpers`, `staticComponents`, or `staticModifiers` if you have set `staticInvokables`. Delete these configs to continue."
    package: "@embroider/core"
    versions: ">=3.5.10 <4.0.0"
  - text: "You have set 'staticEmberSource' to 'false' in your Embroider options. This option has been removed is always considered to have the value 'true'. Please remove this setting to continue."
    package: "@embroider/compat"
    versions: ">=4.0.0"
  - text: "You have set 'staticAddonTrees' to 'false' in your Embroider options. This option has been removed is always considered to have the value 'true'. Please remove this setting to continue."
    package: "@embroider/compat"
    versions: ">=4.0.0"
  - text: "You have set 'staticAddonTestSupportTrees' to 'false' in your Embroider options. This option has been removed is always considered to have the value 'true'. Please remove this setting to continue."
    package: "@embroider/compat"
    versions: ">=4.0.0"
  - text: "You have set 'skipBabel' on your Embroider options. This setting has been removed and you can now configure your babel ignores directly in the babel config in your repo https://babeljs.io/docs/options#ignore"
    package: "@embroider/compat"
    versions: ">=4.0.0"
  - text: "Setting 'staticComponents' is deprecated. Use 'staticInvokables' instead"
    package: "@embroider/compat"
    versions: ">=3.8.0 <3.8.5"
  - text: "Setting 'staticHelpers' is deprecated. Use 'staticInvokables' instead"
    package: "@embroider/compat"
    versions: ">=3.8.0 <3.8.5"
  - text: "Setting 'staticModifiers' is deprecated. Use 'staticInvokables' instead"
    package: "@embroider/compat"
    versions: ">=3.8.0 <3.8.5"
  - text: "You cannot set `staticHelpers`, `staticComponents`, or `staticModifiers` if you have set `staticInvokables`. Delete these configs to continue."
    package: "@embroider/compat"
    versions: ">=3.8.0 <3.8.5"
  - text: "The setting 'staticEmberSource' will default to true in the next version of Embroider and can't be turned off. To prepare for this you should set 'staticEmberSource: true' in your Embroider config."
    package: "@embroider/compat"
    versions: ">=3.8.1 <4.0.0"
  - text: "The setting 'staticAddonTrees' will default to true in the next version of Embroider and can't be turned off. To prepare for this you should set 'staticAddonTrees: true' in your Embroider config."
    package: "@embroider/compat"
    versions: ">=3.8.1 <4.0.0"
  - text: "The setting 'staticAddonTestSupportTrees' will default to true in the next version of Embroider and can't be turned off. To prepare for this you should set 'staticAddonTestSupportTrees: true' in your Embroider config."
    package: "@embroider/compat"
    versions: ">=3.8.1 <4.0.0"
fixes:
  - kind: change-config
    when: "The message says that a setting will default to true"
    steps: |
      Set the option to `true`, and fix what no longer builds. After the upgrade to Embroider 4, remove the option again.
  - kind: change-config
    steps: |
      In `ember-cli-build.js`, remove the old options and set `staticInvokables`.

      ```diff
       return compatBuild(app, buildOnce, {
      -  staticAddonTrees: true,
      -  staticAddonTestSupportTrees: true,
      -  staticEmberSource: true,
      -  staticHelpers: true,
      -  staticModifiers: true,
      -  staticComponents: true,
      +  staticInvokables: true,
       });
      ```

      If one of the three was `false`, leave `staticInvokables` out until every component is found by its import. `skipBabel` moves to `ignore` in the Babel config.
---

Embroider 4 always treats addons and ember-source as static. One option replaced the three for components, helpers and modifiers.

`@embroider/compat` 4.1.30 ignores `staticHelpers`, `staticComponents` and `staticModifiers` without a message. The errors about them come from `@embroider/core`, when something passes it the options directly.
