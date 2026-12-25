---
title: "A second copy of the Glimmer VM is running"
stage: boot
messages:
  - text: "Attempted to set the global context twice. This should only be set once."
    package: "ember-source"
    versions: ">=3.22.0"
  - text: "The global context for Glimmer VM was not set. You must set these global context functions to let Glimmer VM know how to accomplish certain operations. You can do this by importing `setGlobalContext` from `@glimmer/global-context`"
    package: "ember-source"
    versions: ">=3.22.0"
fixes:
  - kind: change-config
    steps: |
      Find the second copy with `pnpm why @glimmer/runtime` and `pnpm why ember-source`. Only ember-source may bring it in. Remove other `@glimmer/*` runtime packages from the app and its addons, then delete `node_modules` and install again.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import setGlobalContext from "@glimmer/global-context";

        setGlobalContext({});

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - glimmer-validator-twice
---

ember-source includes the Glimmer VM and sets it up once at boot. This message means that a package loaded the VM from somewhere else, or that Ember itself loaded twice.
