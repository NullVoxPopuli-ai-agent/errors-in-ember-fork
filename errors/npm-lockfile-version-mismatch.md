---
title: "An old npm can't read the lockfile of a newer npm"
stage: install
messages:
  - text: "Cannot read property '${package}' of undefined"
    package: "npm"
    note: "npm shows `npm ERR! ` before it. In the report, the name was `@ember/optional-features`."
fixes:
  - kind: change-config
    steps: |
      Use the same version of Node and npm on CI as on your computer. In a GitHub workflow, set `node-version` of `actions/setup-node`, and write the version in `engines` in `package.json` too.
related:
  - lockfile-out-of-date
  - wrong-package-manager
links:
  - title: "ember-cli/ember-cli issue 10230"
    url: https://github.com/ember-cli/ember-cli/issues/10230
---

npm 9 and newer write `package-lock.json` in a format that npm 6 does not know. Node 14 comes with npm 6, which fails on the file and names the first package, which is often an Ember one. The package has no fault.
