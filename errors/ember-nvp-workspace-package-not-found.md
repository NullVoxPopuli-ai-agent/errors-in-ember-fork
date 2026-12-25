---
title: "ember.nvp looks for a package of your monorepo on npm"
stage: install
messages:
  - text: "Package `${name}` could not be found"
    package: ember.nvp
    versions: "<2.5.3"
    note: "Comes after `Failed to create project`. Reproduced with 2.5.2."
fixes:
  - kind: upgrade-addon
    package: ember.nvp
    version: ">=2.5.3"
    steps: |
      Run the command again with a newer version, such as `pnpm dlx ember.nvp@latest`.
reproductions:
  - packages:
      ember.nvp: "2.5.2"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      npm pkg set devDependencies.@my-app/mocks='workspace:*'
    run: pnpm dlx ember.nvp@2.5.2 --name my-app --path . --type app --confirm yes --write yes
related:
  - ember-nvp-cannot-migrate
  - workspace-protocol-not-supported
---

ember.nvp looks up the newest version of each package of the app. Before 2.5.3 it also did that for packages with a `workspace:` version, which exist only in your repository.
