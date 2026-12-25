---
title: "An addon uses a very old `ember-cli-babel`"
stage: build
messages:
  - text: "ember-cli-babel 5.x has been deprecated. Please upgrade to at least ember-cli-babel 6.6. Version ${version} located: ${root}"
    package: "ember-cli"
    versions: ">=3.2.0 <5.0.0"
    note: "A deprecation warning."
  - text: "ember-cli-babel 5.x has been deprecated. Please upgrade to at least ember-cli-babel 6.6. Version ${version} located: ${addonChainString}"
    package: "ember-cli-babel"
    versions: ">=5.2.8 <6.0.0"
    note: "A deprecation warning."
  - text: "DEPRECATION: ember-cli-babel 5.x has been deprecated. Please upgrade to at least ember-cli-babel 6.6. Version ${version} located: ${addonChainString}"
    package: "ember-cli-babel"
    versions: ">=5.2.8 <6.0.0"
    note: "A warning."
  - text: "Please run: ember install ember-cli-import-polyfill"
    package: "ember-cli-babel"
    versions: ">=5.1.10 <8.0.0"
    note: "A warning."
  - text: 'Putting the "includePolyfill" option in "babel" is deprecated, please put it in "ember-cli-babel" instead.'
    package: "ember-cli-babel"
    versions: ">=5.2.0 <7.0.0"
    note: "A deprecation warning."
  - text: 'Putting the "compileModules" option in "babel" is deprecated, please put it in "ember-cli-babel" instead.'
    package: "ember-cli-babel"
    versions: ">=5.2.0 <7.0.0"
    note: "A deprecation warning."
fixes:
  - kind: change-config
    when: "The message names an addon"
    steps: |
      The line "located:" shows the path to the addon. Upgrade it.
  - kind: pin-dependency
    when: "The addon has no newer version"
    package: "ember-cli-babel"
    version: "^8.2.0"
    steps: |
      This can work for simple addons. Look for another addon in the long run.
  - kind: change-config
    when: "The option is in your app"
    steps: |
      ```diff
      -babel: { includePolyfill: true },
      +"ember-cli-babel": { includePolyfill: true },
      ```
---

`ember-cli-babel` 5 is from 2015. ember-cli 5 no longer has the code that worked around it.
