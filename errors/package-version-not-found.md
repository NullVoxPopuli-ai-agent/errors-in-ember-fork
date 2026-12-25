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
---

The registry has no package with that name, or no version in that range. A private package gives the same error when you are not signed in to its registry.
