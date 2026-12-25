---
title: Your Node.js version is outside the range that the project allows
stage: install
messages:
  - text: "ERR_PNPM_UNSUPPORTED_ENGINE  Unsupported environment (bad pnpm and/or Node.js version)"
    package: pnpm
  - text: |-
      npm error code EBADENGINE
      npm error engine Unsupported engine
    package: npm
    note: "Only when `engine-strict` is on."
  - text: 'The engine "node" is incompatible with this module. Expected version "${range}". Got "${version}"'
    package: yarn
    note: yarn 1
fixes:
  - kind: change-config
    when: The app works on newer Node.js versions
    steps: |
      Change `engines.node` in `package.json` to a range that includes your version. ember-source 7.5 apps start with `>= 20.19.0`.
  - kind: change-config
    when: The app needs an old Node.js version
    steps: |
      Install the version that `engines.node` asks for with your Node.js version manager.
reproductions:
  - title: ERR_PNPM_UNSUPPORTED_ENGINE
    packages:
      pnpm: "10.28.0"
      node: "22.24.0"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {},
          "engines": {
            "node": "14.* || 16.*"
          }
        }
    run: "npx --yes pnpm@10.28.0 install --engine-strict"
  - title: EBADENGINE
    packages:
      npm: "10.9.9"
      node: "22.24.0"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {},
          "engines": {
            "node": "14.* || 16.*"
          }
        }
    run: "npx --yes npm@10.9.9 install --engine-strict"
  - title: 'The engine "node" is incompatible with this module'
    packages:
      yarn: "1.22.22"
      node: "22.24.0"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {},
          "engines": {
            "node": "14.* || 16.*"
          }
        }
    run: "npx --yes yarn@1.22.22 install"
---

`engines.node` in `package.json` lists the Node.js versions that the project supports. Older Ember blueprints list versions such as `14.* || 16.*`, which leaves out every current version.
