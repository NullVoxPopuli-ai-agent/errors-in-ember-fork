---
title: "An addon that lists `@glimmer/tracking` as a dependency does not build with Vite"
stage: build
messages:
  - text: '[commonjs--resolver] Failed to resolve entry for package "@glimmer/tracking". The package may have incorrect main/module/exports specified in its package.json.'
    package: vite
    versions: "<8.0.0"
    note: "Seen with vite 7.3.8."
  - text: 'Could not resolve "@glimmer/tracking.json" [plugin embroider-esbuild-resolver]'
    package: "@embroider/vite"
    source: https://github.com/ember-bootstrap/ember-bootstrap/issues/2262
    note: "From the development server."
fixes:
  - kind: change-config
    when: You own the addon
    steps: |
      Remove `@glimmer/tracking` from `dependencies` and `peerDependencies`. Keep `ember-source` in `peerDependencies`: the import of `@glimmer/tracking` comes from there.
awaiting:
  - release: "`ember-bootstrap` 7.0.0, without `@glimmer/tracking` as a peer dependency"
    checked: "2026-12-25"
    note: "`ember-bootstrap` 6.7.0 has this error."
    pulls:
      - title: Prepare Release v7.0.0
        url: https://github.com/ember-bootstrap/ember-bootstrap/pull/2359
conflicts:
  - packages:
      ember-bootstrap: "6.7.0"
      "@embroider/vite": "*"
reproductions:
  - packages:
      ember-bootstrap: "6.7.0"
      ember-source: "6.12.1"
      "@embroider/vite": "1.8.6"
      vite: "7.3.8"
    project: |
      pnpm dlx ember-cli@6.12.0 new my-app --blueprint @ember/app-blueprint@6.12.0 --pnpm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@6.12.1 @embroider/vite@1.8.6 vite@7.3.8 ember-bootstrap@6.7.0 bootstrap@5.3.9 @popperjs/core@2.11.8
    files:
      app/templates/application.gjs: |
        import BsButton from "ember-bootstrap/components/bs-button";

        <template><BsButton>Save</BsButton></template>
    run: pnpm vite build
related:
  - test-helpers-get-root-element-missing
---

`ember-source` provides `@glimmer/tracking`. The npm package with that name is an old v1 addon without any code for a v2 build. When an addon lists the package, the import goes to that copy and not to `ember-source`, and Vite finds no file there.
