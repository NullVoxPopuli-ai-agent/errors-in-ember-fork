---
title: "`macroCondition` gets something that the build can't work out"
stage: build
messages:
  - text: "the first argument to macroCondition must be statically known"
    package: "@embroider/macros"
    versions: ">=0.40.0"
fixes:
  - kind: change-code
    when: "The condition uses a variable or a function of yours"
    steps: |
      Use only macros and literal values inside `macroCondition`, and call the macros in place:

      ```diff
      -const testing = isTesting();
      -if (macroCondition(testing)) {
      +if (macroCondition(isTesting())) {
      ```
  - kind: pin-dependency
    when: "It fails only with code coverage, such as `ember-cli-code-coverage`"
    package: "@embroider/macros"
    version: "^1.16.12"
related:
  - macros-dependency-satisfies
links:
  - title: "embroider-build/embroider issue 2403"
    url: https://github.com/embroider-build/embroider/issues/2403
---

`macroCondition` removes a branch while the app builds, so the value has to be known then. Code coverage adds counters to every condition. Since 1.16.12, the macros can see through those counters.
