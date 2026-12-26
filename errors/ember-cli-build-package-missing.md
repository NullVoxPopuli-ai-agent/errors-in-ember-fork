---
title: "`ember-cli-build.js` needs a package that is not installed"
stage: build
messages:
  - text: "Could not `import('${path}/ember-cli-build.js')`: Cannot find module '${package}'"
    package: "ember-cli"
fixes:
  - kind: change-config
    when: "You removed the package on purpose"
    steps: |
      Remove the `require` and the code that uses it from `ember-cli-build.js`. Look in the same way at `config/environment.js`, `config/targets.js` and `testem.js`.
  - kind: realign-dependencies
    when: "The build still needs it"
    packages:
      prember: "^2.1.0"
    steps: |
      Install the package again. The version below is an example.
reproductions:
  - packages:
      ember-source: "4.12.4"
    project: |
      npx --yes ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
      sed -i "1i const prember = require('prember');" ember-cli-build.js
    run: npx ember build
related:
  - ember-cli-cleanup-error
---

Another error, `Cannot read properties of undefined (reading 'cleanup')`, stands above this one and hides it. The real reason is this line.
