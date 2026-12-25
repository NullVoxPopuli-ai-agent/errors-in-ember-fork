---
title: "ember-cli can't load an addon"
stage: build
messages:
  - text: "The `${name}` addon could not be found at `${path}`."
    package: "ember-cli"
    versions: ">=0.2.0 <3.4.1"
  - text: "The `${name}` addon could not be found at `${path}` or was otherwise invalid."
    package: "ember-cli"
    versions: ">=3.4.1"
  - text: "${name} at ${realPath} is missing its addon main file"
    package: "ember-cli"
    versions: ">=3.25.3"
  - text: "An error occurred in the constructor for ${addonInfoName} at ${path}"
    package: "ember-cli"
    versions: ">=2.15.0"
  - text: "An error occured in the constructor for ${addonInfoName} at ${path}"
    package: "ember-cli"
    versions: ">=2.14.0 <2.15.0"
  - text: "An addon must define a `name` property."
    package: "ember-cli"
    versions: ">=0.0.47 <2.16.0"
  - text: "An addon must define a `name` property (found at ${root})."
    package: "ember-cli"
    versions: ">=2.16.0"
  - text: "specifies a missing dependency '${data}'"
    package: "ember-cli"
    versions: ">=3.4.4"
    note: "A warning."
  - text: "specifies a missing ember-addon 'main' file at relative path '${data}'"
    package: "ember-cli"
    versions: ">=3.4.4"
    note: "A warning."
  - text: "The directory ${addonPath} does not appear to be a valid addon directory."
    package: "ember-cli"
    versions: ">=3.5.0 <7.2.0"
fixes:
  - kind: change-config
    when: "The addon is from npm"
    steps: |
      Delete `node_modules`, and install again. If the message stays, the addon does not work with your version of Node or ember-cli. The stack trace below the message shows why. Upgrade the addon.
  - kind: change-code
    when: "The addon is in `lib/`"
    steps: |
      Check that its `package.json` has `"keywords": ["ember-addon"]`, that its `index.js` exports an object with `name`, and that `ember-addon.paths` in the app's `package.json` has the folder.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-cli: "5.12.0"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-cli=5.12.0
      npm install --legacy-peer-deps
    files:
      lib/my-addon/package.json: |
        {
          "name": "my-addon",
          "keywords": ["ember-addon"]
        }
      lib/my-addon/index.js: |
        'use strict';

        module.exports = {};
    run: |
      npm pkg set "ember-addon.paths[]=lib/my-addon"
      npx ember build --environment=development
---

ember-cli loads the `index.js` of every addon before the build starts, so one broken addon stops everything.
