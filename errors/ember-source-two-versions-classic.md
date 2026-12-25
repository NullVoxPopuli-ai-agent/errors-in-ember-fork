---
title: "A classic build finds a second `ember-source` with another version"
stage: build
messages:
  - text: "ember-source declared implicit-module ${path} but that is not accessible outside the package"
    package: ember-auto-import
    versions: ">=2.12.0"
    note: "The path starts with `./dist/packages/` or `./dist/dev/packages/`. Seen with ember-source 7.5.0 next to 6.12.1."
fixes:
  - kind: change-config
    steps: |
      Find the second copy.

      ```sh
      pnpm why ember-source   # or: npm ls ember-source
      ```

      An addon should have `ember-source` in `peerDependencies`, not in `dependencies`. In a monorepo, give every package the same version.
  - kind: pin-dependency
    when: You can't change the package that brings the second copy
    package: ember-source
    version: "~7.5.0"
    steps: |
      Use the version that your app has.
reproductions:
  - packages:
      ember-source: "7.5.0"
      ember-auto-import: "2.13.2"
    project: |
      npx --yes ember-cli@7.5.0 new my-app --blueprint @ember-tooling/classic-build-app-blueprint@7.5.0 --skip-git --skip-npm --lang en
      cd my-app
      npm pkg set devDependencies.ember-source=7.5.0 devDependencies.ember-auto-import=2.13.2
      npm install --legacy-peer-deps
    files:
      lib/old/package.json: |
        {
          "name": "old",
          "version": "1.0.0",
          "keywords": ["ember-addon"],
          "dependencies": {
            "ember-auto-import": "2.13.2",
            "ember-cli-babel": "8.3.2",
            "ember-source": "6.12.1"
          }
        }
      lib/old/index.js: |
        module.exports = { name: "old" };
      lib/old/addon/index.js: |
        export default 1;
    run: |
      npm install --legacy-peer-deps ./lib/old
      npx ember build --environment=development
related:
  - invalid-v2-addon-metadata
---

On a classic build, `ember-source` 7 gives ember-auto-import a list of its files. ember-auto-import finds the package by name, so it uses the list of one copy with the `package.json` of the other. The files moved between the versions, and the paths do not match.
