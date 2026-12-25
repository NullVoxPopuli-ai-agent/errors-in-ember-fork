---
title: The package, or that version of it, is not on npm
stage: install
messages:
  - text: "ERR_PNPM_NO_MATCHING_VERSION  No matching version found for ${package}@${range} while fetching it from ${registry}"
    package: pnpm
  - text: "npm error notarget No matching version found for ${package}@${range}."
    package: npm
  - text: 'error Couldn''t find any versions for "${package}" that matches "${range}"'
    package: yarn
    note: yarn 1
  - text: "ERR_PNPM_FETCH_404  GET ${url}: Not Found - 404"
    package: pnpm
  - text: "npm error 404  '${package}@${range}' is not in this registry."
    package: npm
  - text: "error Error: ${url}: Not found"
    package: yarn
    note: yarn 1
fixes:
  - kind: change-config
    when: The version does not exist
    steps: |
      Run `npm view <package> versions` and choose one from the list.
  - kind: change-config
    when: The package does not exist
    steps: |
      Check the name. Some Ember polyfills have a repository name that differs from the npm name. For example, `undeprecate-inject-from-at-ember-service` is `babel-plugin-undeprecate-inject-from-at-ember-service` on npm.
reproductions:
  - title: ERR_PNPM_NO_MATCHING_VERSION
    packages:
      pnpm: "10.28.0"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "@ember/test-helpers": "99.0.0"
          }
        }
    run: "npx --yes pnpm@10.28.0 install"
  - title: "No matching version found for @ember/test-helpers@99.0.0."
    packages:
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
            "@ember/test-helpers": "99.0.0"
          }
        }
    run: "npx --yes npm@10.9.9 install"
  - title: 'Couldn''t find any versions for "@ember/test-helpers"'
    packages:
      yarn: "1.22.22"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "@ember/test-helpers": "99.0.0"
          }
        }
    run: "npx --yes yarn@1.22.22 install"
  - title: ERR_PNPM_FETCH_404
    packages:
      pnpm: "10.28.0"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "undeprecate-inject-from-at-ember-service": "*"
          }
        }
    run: "npx --yes pnpm@10.28.0 install"
  - title: is not in this registry
    packages:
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
            "undeprecate-inject-from-at-ember-service": "*"
          }
        }
    run: "npx --yes npm@10.9.9 install"
  - title: "yarn: Not found"
    packages:
      yarn: "1.22.22"
    project: |
      mkdir my-app
      cd my-app
    files:
      package.json: |
        {
          "name": "my-app",
          "private": true,
          "devDependencies": {
            "undeprecate-inject-from-at-ember-service": "*"
          }
        }
    run: "npx --yes yarn@1.22.22 install"
---

The registry has no package with that name, or no version in that range. A private package gives the same error when you are not signed in to its registry.
