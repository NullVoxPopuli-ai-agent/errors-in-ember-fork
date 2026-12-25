---
title: npm rejects an override of a package that the app also installs
stage: install
messages:
  - text: |-
      npm error code EOVERRIDE
      npm error Override for ${package}@${range} conflicts with direct dependency
    package: npm
    note: Seen with npm 10.9.9.
fixes:
  - kind: change-config
    steps: |
      Set the version once, in `devDependencies`, and point the override at it with `$`:

      ```json
      {
        "devDependencies": {
          "@ember/test-waiters": "^4.1.2"
        },
        "overrides": {
          "@ember/test-waiters": "$@ember/test-waiters"
        }
      }
      ```
reproductions:
  - packages:
      npm: "10.9.9"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "@ember/test-waiters": "^4.1.2"
          },
          "overrides": {
            "@ember/test-waiters": "3.1.0"
          }
        }
    run: "npx --yes npm@10.9.9 install"
---

npm does not allow an override to give a direct dependency another version than `package.json` does. It comes up when you pin a package such as `@ember/test-waiters` for the whole tree while the app lists it too.
