---
title: "Embroider works only with addons that use Babel 7"
stage: build
messages:
  - text: "@embroider/compat only supports v1 addons that use babel 6 or 7"
    package: "@embroider/compat"
    versions: ">=0.3.5 <0.43.0"
  - text: "@embroider/compat only supports v1 addons that use babel 7"
    package: "@embroider/compat"
    versions: ">=0.43.0 <2.1.1"
  - text: "`@embroider/compat` only supports apps and addons that use Babel v7."
    package: "@embroider/compat"
    versions: ">=2.1.1"
  - text: "${name} is using babel 5. Not installing our custom plugin."
    package: "@embroider/compat"
    versions: ">=0.3.5"
fixes:
  - kind: upgrade-addon
    when: "The app or your own addon has an old `ember-cli-babel`"
    package: "ember-cli-babel"
    version: "^8.2.0"
    steps: |
      Set `"ember-cli-babel": "^8.2.0"` and add `"@babel/core": "^7.29.0"` to `devDependencies`. This `ember-cli-babel` does not accept Babel 8.
  - kind: pin-dependency
    when: "An addon has the old version"
    package: "ember-cli-babel"
    version: "^8.2.0"
    steps: |
      Try an override. Addons that import from `@ember/…` paths mostly work with it.
  - kind: change-code
    when: "The addon has no newer version"
    steps: |
      Remove the addon. Versions 5 and 6 of `ember-cli-babel` stopped in 2018, so the addon has had no work since then.
awaiting:
  - release: "`ember-cli-babel` with support for Babel 8"
    checked: "2026-12-25"
    note: |
      Version 8.3.2 accepts only `@babel/core` 7. The pull request is a draft.
    pulls:
      - title: Support Babel 8 alongside Babel 7
        url: https://github.com/emberjs/ember-cli-babel/pull/537
---

Embroider compiles every addon again with the tools of today, and it can't read a Babel 5 or 6 config.
