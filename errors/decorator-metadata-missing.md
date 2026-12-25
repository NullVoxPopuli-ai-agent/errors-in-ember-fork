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
---

From ember-source 7.5 on, Ember's decorators also work as standard decorators. Those store what they know in `Symbol.metadata`, which not every compiler and browser has yet.
