---
title: "ember.nvp stops because the app still needs ember-cli"
stage: build
messages:
  - text: "ember.nvp cannot migrate this project yet. Change these first:"
    package: ember.nvp
    versions: ">=1.15.0"
fixes:
  - kind: change-config
    steps: |
      Work through the numbered list below the message, then run ember.nvp again. It has not written anything yet.

      - **v1 addons:** upgrade each one to a v2 version, or remove it.
      - **Templates in `.hbs` files:** convert them with `npx @embroider/template-tag-codemod`.
      - **Build settings in `ember-cli-build`:** replace `app.import()` with an import in your code, move Babel plugins to the Babel config, and remove `autoImport`.
      - **Files in `vendor/`:** import them from your code, or install them from npm.
  - kind: change-code
    when: The list is long
    steps: |
      `npx ember-upgrade` does most of these steps with codemods, with one commit for each.
    url: https://github.com/NullVoxPopuli/ember-upgrade
reproductions:
  - packages:
      ember.nvp: "3.4.1"
      ember-source: "6.7.0"
    project: |
      pnpm dlx ember-cli@6.7.2 new my-app --pnpm --skip-git
      cd my-app
    run: pnpm dlx ember.nvp@3.4.1 --name my-app --path . --type app --confirm yes --write yes
related:
  - ember-nvp-workspace-package-not-found
  - vite-codemod-requirements
links:
  - title: ember.nvp
    url: https://github.com/NullVoxPopuli/ember.nvp
---

An app from ember.nvp builds with Vite alone. It has no `ember-cli-build.js` and no `@embroider/compat`, so v1 addons, loose templates and classic build settings have nowhere to go.
