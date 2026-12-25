---
title: "ember-cli found a setting from an old version"
stage: build
messages:
  - text: "${name} is using the deprecated ember-addon-main definition. It should be updated to {'ember-addon': {'main': '${main}'}}"
    package: "ember-cli"
    versions: ">=0.0.47 <3.0.0"
    note: "A deprecation warning."
  - text: "`usePodsByDefault` is no longer supported in 'config/environment.js', use `usePods` in '.ember-cli' instead."
    package: "ember-cli"
    versions: ">=0.1.15 <3.0.0"
    note: "A deprecation warning."
  - text: "Using both .ember-cli usePods settings and --pod flag"
    package: "ember-cli"
    versions: ">=2.18.0 <4.9.0"
    note: "A deprecation warning."
  - text: "You have not included `ember-cli-shims` in your project's `bower.json` or `package.json`. This only works if you provide an alternative yourself and unset `app.vendorFiles['app-shims.js']`."
    package: "ember-cli"
    versions: ">=2.11.0 <5.0.0"
    note: "A warning."
  - text: "Usage of EmberApp.legacyFilesToAppend is deprecated. Please use EmberApp.import instead for the following files: '${legacyFilesToAppend}'"
    package: "ember-cli"
    versions: ">=2.4.3 <3.0.0"
    note: "A deprecation warning."
  - text: "Usage of EmberApp.vendorStaticStyles is deprecated. Please use EmberApp.import instead for the following files: '${vendorStaticStyles}'"
    package: "ember-cli"
    versions: ">=2.4.3 <3.0.0"
    note: "A deprecation warning."
  - text: "ember-cli-test-loader should now be included as an NPM module with version 1.1.0 or greater."
    package: "ember-cli"
    versions: ">=2.7.0 <2.17.0"
    note: "A deprecation warning."
  - text: "ember-cli-test-loader should now be included as an npm module with version 1.1.0 or greater."
    package: "ember-cli"
    versions: ">=2.17.0 <3.0.0"
    note: "A deprecation warning."
  - text: "EmberApp.concatFiles() is deprecated. Please use the `broccoli-concat` module directly."
    package: "ember-cli"
    versions: ">=2.7.0 <3.0.0"
    note: "A deprecation warning."
  - text: |-
      `ember-cli/ext/promise` is deprecated, use `rsvp` instead. Required here:
      ${stack}
    package: "ember-cli"
    versions: ">=2.12.0 <3.0.0"
    note: "A deprecation warning."
  - text: "`ember-cli/lib/errors/silent.js` is deprecated, use `silent-error` instead."
    package: "ember-cli"
    versions: ">=1.13.15 <2.11.0"
    note: "A deprecation warning."
  - text: |-
      `ember-cli/lib/errors/silent.js` is deprecated, use `silent-error` instead. Required here:
      ${stack}
    package: "ember-cli"
    versions: ">=2.11.0 <4.6.0"
    note: "A deprecation warning."
  - text: 'Addon "${name}" (found at "${root}") is manually placing files in the legacy "modules" folder. Support for this will be removed in a future version.'
    package: "ember-cli"
    versions: ">=3.2.0 <3.17.0"
    note: "A deprecation warning."
  - text: 'Addon "${name}" (found at "${root}") is manually generating AMD modules. Code should be ES6 modules only. Support for this will be removed in a future version.'
    package: "ember-cli"
    versions: ">=3.2.0 <5.0.0"
    note: "A deprecation warning."
  - text: "`package` hook must be a function, falling back to default packaging."
    package: "ember-cli"
    versions: ">=3.4.1 <5.0.0"
    note: "A warning."
  - text: "The ${experimentName} experiment in ember-cli has been deprecated and will be removed."
    package: "ember-cli"
    versions: ">=3.14.0 <6.7.0"
    note: "A warning."
  - text: |-
      Support for generating a Travis CI config file is deprecated.
      You can keep using Travis CI, or you could also consider switching to GitHub Actions instead.
    package: "ember-cli"
    versions: ">=5.5.0 <6.3.0"
    note: "A deprecation warning, with the id `travis-ci-support`."
fixes:
  - kind: change-config
    when: "The setting is in your app"
    steps: |
      Compare the app with a new one of the version that you upgrade to, and take over the changes.

      ```sh
      npx ember-cli-update --to <version>
      ```

      https://github.com/ember-cli/ember-new-output shows the difference between any two versions.
  - kind: change-config
    when: "The message names an addon"
    steps: |
      The addon uses a part of ember-cli that is gone or going.
reproductions:
  - packages:
      ember-source: "2.18.2"
      ember-cli: "3.0.4"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2 devDependencies.ember-cli=3.0.4
      npm install --legacy-peer-deps
    files:
      .ember-cli: |
        {
          "usePods": true
        }
    run: npx ember generate component cart-item --pod
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/travis-ci-support
---

These are warnings from older versions of ember-cli. All of them have a replacement, and most went away in ember-cli 3.0 or 5.0.
