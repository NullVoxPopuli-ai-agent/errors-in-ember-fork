---
title: "Ember's decorators ran without decorator metadata"
stage: runtime
messages:
  - text: "Ember's decorators need decorator metadata, but ${contextName} has none. If you're compiling with TypeScript's decorator emit, you need to polyfill `Symbol.metadata` before any classes are defined, for example with `Symbol.metadata ??= Symbol('Symbol.metadata')`."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-config
    steps: |
      Compile decorators with `decorator-transforms`, as the app blueprint does. If TypeScript compiles them, define the symbol before any class:

      ```js
      Symbol.metadata ??= Symbol("Symbol.metadata");
      ```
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
        import { service } from "@ember/service";

        class Cart {}

        service(undefined, { kind: "field", name: "router", static: false, private: false, addInitializer() {} });

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

From ember-source 7.5 on, Ember's decorators also work as standard decorators. Those store what they know in `Symbol.metadata`, which not every compiler and browser has yet.
