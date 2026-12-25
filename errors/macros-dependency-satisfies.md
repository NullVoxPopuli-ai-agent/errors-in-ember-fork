---
title: "A call to an `@embroider/macros` function is not valid"
stage: build
messages:
  - text: "macroDependencySatisfies requires two arguments, you passed ${count}"
    package: "@embroider/macros"
    versions: ">=0.0.12"
  - text: "all arguments to macroDependencySatisfies must be string literals"
    package: "@embroider/macros"
    versions: ">=0.0.12"
  - text: "all arguments to macroGetOwnConfig must be string literals"
    package: "@embroider/macros"
    versions: ">=0.0.12"
  - text: "all arguments to macroGetConfig must be string literals"
    package: "@embroider/macros"
    versions: ">=0.0.12"
  - text: "all arguments to macroAppEmberSatisfies must be string literals"
    package: "@embroider/macros"
    versions: ">=1.19.0"
  - text: "macroGetConfig requires at least one argument"
    package: "@embroider/macros"
    versions: ">=0.0.12"
  - text: "macroCondition requires one arguments, you passed ${count}"
    package: "@embroider/macros"
    versions: ">=0.14.0"
  - text: "argument to macroCondition must be statically analyzable"
    package: "@embroider/macros"
    versions: ">=0.14.0"
  - text: "first argument to macroMaybeAttrs must be statically analyzable"
    package: "@embroider/macros"
    versions: ">=0.14.0"
  - text: "the argument to the each() macro must be an array"
    package: "@embroider/macros"
    versions: ">=0.14.0"
  - text: "importSync eager mode doesn't implement non string literal arguments yet"
    package: "@embroider/macros"
    versions: ">=0.38.0 <1.17.0"
  - text: "argument ${value} to macroFailBuild is not statically analyzable"
    package: "@embroider/macros"
    versions: ">=0.3.5"
  - text: "macroFailBuild requires at least one argument"
    package: "@embroider/macros"
    versions: ">=0.3.5"
  - text: "dependencySatisfies takes exactly two arguments, you passed ${count}"
    package: "@embroider/macros"
    versions: ">=0.20.0"
  - text: "macroCondition can only be used as the predicate of an if statement, ternary expression, or && / || logical expression"
    package: "@embroider/macros"
    versions: ">=1.20.7"
  - text: "macroCondition can only be used as the predicate of an if statement or ternary expression"
    package: "@embroider/macros"
    versions: "<1.20.7"
fixes:
  - kind: change-code
    steps: |
      Write the values out in the call.

      ```js
      import { dependencySatisfies, importSync, macroCondition } from "@embroider/macros";

      if (macroCondition(dependencySatisfies("ember-source", ">=6.0.0"))) {
        importSync("./modern.js");
      }
      ```

      `macroCondition` takes only other macros, and no variable or function of your own.
reproductions:
  - title: "dependencySatisfies takes exactly two arguments, you passed ${count}"
    packages:
      ember-source: "7.5.0"
      "@embroider/macros": "1.21.4"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 @embroider/macros@1.21.4
    files:
      app/templates/application.gjs: |
        import { dependencySatisfies, macroCondition } from '@embroider/macros';

        export const modern = macroCondition(dependencySatisfies('ember-source')) ? 1 : 0;

        <template>Loaded</template>
    run: pnpm dev
    result: Open the page, and look at the terminal.
  - title: "macroCondition can only be used as the predicate of an if statement, ternary expression,…"
    packages:
      ember-source: "7.5.0"
      "@embroider/macros": "1.21.4"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0 @embroider/macros@1.21.4
    files:
      app/templates/application.gjs: |
        import { dependencySatisfies, macroCondition } from '@embroider/macros';

        export const modern = macroCondition(dependencySatisfies('ember-source', '>=6.0.0'));

        <template>Loaded</template>
    run: pnpm dev
    result: Open the page, and look at the terminal.
---

Macros run while the app builds. At that time, the value of a variable is not known.

The messages that start with `macro`, such as `macroDependencySatisfies`, come from templates. The others come from JavaScript.
