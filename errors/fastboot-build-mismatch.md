---
title: "FastBoot can't read the build of the app"
stage: runtime
messages:
  - text: "Couldn't find %s. You may need to update your version of ember-cli-fastboot."
    package: "fastboot"
    versions: ">=0.0.1 <0.0.2"
  - text: "Couldn't find ${pkgPath}. You may need to update your version of ember-cli-fastboot."
    package: "fastboot"
    versions: ">=0.0.2"
  - text: "An incompatible version between `ember-cli-fastboot` and `fastboot` was found. Please update the version of fastboot library that is compatible with ember-cli-fastboot."
    package: "fastboot"
    versions: ">=1.0.0"
  - text: "${pkgPath} was malformed or did not contain a fastboot config. Ensure that you have a compatible version of ember-cli-fastboot."
    package: "fastboot"
    versions: ">=3.1.0"
  - text: "Failed to load Ember app from app.js, make sure it was built for FastBoot with the `ember fastboot:build` command."
    package: "fastboot"
    versions: ">=1.0.0"
  - text: |-
      You must instantiate FastBoot with a distPath option that contains a path to a dist directory produced by running ember fastboot:build in your Ember app:

      new FastBootServer({
        distPath: 'path/to/dist'
      });
    package: "fastboot"
    versions: ">=0.0.2"
  - text: "Could not idenfity head and body of the document! Make sure the document is well formed."
    package: "fastboot"
    versions: ">=1.1.3"
  - text: "Fastboot was not able to find ${tag} in base HTML. It could not replace the contents."
    package: "fastboot"
    versions: ">=1.0.0"
fixes:
  - kind: realign-dependencies
    packages:
      "fastboot": "^6.0.0"
      "ember-cli-fastboot": "^6.0.0"
    steps: |
      Use the same major version of both, and build again. `distPath` has to point to the output of `ember build`.

      `index.html` needs `<!-- EMBER_CLI_FASTBOOT_HEAD -->` and `<!-- EMBER_CLI_FASTBOOT_BODY -->`, which `{{content-for "head"}}` and `{{content-for "body"}}` add.
---

`ember-cli-fastboot` writes a manifest into the build, and `fastboot` reads it on the server.
