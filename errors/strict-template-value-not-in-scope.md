---
title: "A `.gjs` or `.gts` template uses something that is not imported"
stage: build
messages:
  - text: "Attempted to resolve a component in a strict mode template, but that value was not in scope: ${expr}"
    package: "ember-source"
    versions: ">=3.25.0 <5.6.0"
  - text: "Attempted to resolve a modifier in a strict mode template, but it was not in scope: ${name}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Attempted to resolve a ${type} in a strict mode template, but that value was not in scope: ${expr}"
    package: "ember-source"
    versions: ">=3.25.0 <5.6.0 || >=5.9.0"
  - text: "Attempted to resolve a value in a strict mode template, but that value was not in scope: ${freeName}"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "Attempted to resolve a component in a strict mode template, but that value was not in scope: {unknown variable}"
    package: "ember-source"
    versions: ">=5.6.0"
  - text: "Attempted to resolve a ${type} in a strict mode template, but that value was not in scope: {unknown variable}"
    package: "ember-source"
    versions: ">=5.6.0"
  - text: "Attempted to invoke a component that was not in scope in a strict mode template, `<${variable}>`. If you wanted to create an element with that name, convert it to lowercase - `<${toLowerCase}>`"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "You attempted to invoke a path (`${path}`) but ${head} was not in scope"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "You attempted to invoke a path (`{{#${path}}}`) but ${head} was not in scope"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "You attempted to invoke a path (`{{#${path}}}`) as a modifier, but ${head} was not in scope. Try adding `this` to the beginning of the path"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
  - text: "You attempted to invoke a path (`<${path}>`) but ${head} was not in scope"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "You attempted to render a path (`{{${path}}}`), but ${head} was not in scope"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "You attempted to invoke a path (`{{${path}}}`) as a modifier, but ${head} was not in scope"
    package: "ember-source"
    versions: ">=5.9.0"
  - text: |-
      You attempted to pass a path as argument (`${argName}={{${path}}}`) but ${head} was not in scope. Try:
      * `${argName}={{this.${path}}}` if this is meant to be a property lookup, or
      * `${argName}={{(${path})}}` if this is meant to invoke the resolved helper, or
      * `${argName}={{helper "${path}"}}` if this is meant to pass the resolved helper by value
    package: "ember-source"
    versions: ">=5.9.0"
  - text: "You used ${variable}.${tail} as a tag name, but ${variable} is not in scope"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "(${readableType}) cannot resolve string values in strict mode templates"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: "(${readableType}) cannot resolve string values, you must pass a ${readableType} definition directly"
    package: "ember-source"
    versions: ">=3.25.0"
  - text: 'could not find import for path "${original}" in ${relativePath}'
    package: "ember-template-imports"
    versions: ">=0.1.0 <0.2.14"
  - text: "could not find import for element ${tag} in ${relativePath}"
    package: "ember-template-imports"
    versions: ">=0.1.0 <1.0.0"
  - text: "could not find helper: ${helper}"
    package: "ember-template-imports"
    versions: ">=0.1.0 <1.0.0"
  - text: "is not imported"
    package: "ember-template-imports"
    versions: ">=0.1.0 <1.0.0"
    note: "A warning."
  - text: "modifier ${original} is not imported"
    package: "ember-template-imports"
    versions: ">=0.1.0 <1.0.0"
fixes:
  - kind: change-code
    steps: |
      Import the name. The common ones:

      | Name | Import from |
      | --- | --- |
      | `on` | `@ember/modifier` |
      | `fn`, `hash`, `array`, `concat`, `get`, `uniqueId` | `@ember/helper` |
      | `LinkTo` | `@ember/routing` |
      | `Input`, `Textarea` | `@ember/component` |
      | `pageTitle` | `ember-page-title` |

      For a property of the class, write `this.name`. For an argument, write `@name`.

      ember-source 7 has several of these built in, so check the release notes before you add an import that you may not need.
  - kind: change-code
    when: "The name is a TypeScript `enum` or `namespace` from the same file"
    steps: |
      The compiler does not see these. Use an object, or move the enum to its own `.ts` file and import it.

      ```diff
      -enum Size { Small = "small", Large = "large" }
      +const Size = { Small: "small", Large: "large" } as const;
      ```

      Where the code uses `Size` as a type, write `(typeof Size)[keyof typeof Size]`.
  - kind: upgrade-addon
    when: "The component is in a `.gts` file of a v1 addon, and only Embroider builds fail"
    package: "@embroider/compat"
    version: ">=3.6.3"
    url: https://github.com/embroider-build/embroider/issues/2119
    steps: |
      TypeScript removes imports that only the template uses. If the update is not enough, set `onlyRemoveTypeImports: true` for the TypeScript plugin in the Babel options of the addon.
  - kind: upgrade-addon
    when: "The name is imported, and the error appears in the browser"
    package: "babel-plugin-ember-template-compilation"
    version: "^2.4.1 || ^4.0.2"
    steps: |
      Versions before 2.1.0 don't pass the imports of a `<template>` tag to the compiler, so every name looks like it is missing. ember-source 7 needs version 4.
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
        <template>
          <button type="button" {{on "click" @save}}>{{label}}</button>
          <Icon />
        </template>
    run: pnpm build
  - title: The name is imported, but the template compiler plugin is too old
    packages:
      babel-plugin-ember-template-compilation: "2.0.3"
      ember-source: "6.8.4"
    project: |
      npx --yes ember-cli@6.8.0 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-source@6.8.4 babel-plugin-ember-template-compilation@2.0.3
    files:
      app/templates/application.gjs: |
        import { pageTitle } from 'ember-page-title';

        <template>{{pageTitle "MyApp"}}</template>
    run: |
      npx vite build --mode development
      npx ember test --path dist
---

In a `<template>` tag, every name comes from JavaScript. Nothing is looked up in `app/components` or `app/helpers`.
