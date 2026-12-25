---
title: "`hbs` or `precompileTemplate` got a value that is not static"
stage: build
messages:
  - text: "hbs can only accept static options but you passed ${node}"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=2.0.0 <4.3.0"
  - text: "hbs can only accept static options"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=2.0.0 <4.3.0"
  - text: "${name} can only accept static options but you passed ${node}"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=4.3.0"
  - text: "${name} can only accept static options"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=4.3.0"
  - text: "Scope objects for `${name}` must be an object expression containing only references to in-scope values"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=4.3.0 <5.1.0"
  - text: "Scope objects for `${name}` may only contain direct references to in-scope values, e.g. { ${keyName} } or { ${keyName}: ${keyName} }"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=4.3.0"
  - text: "Scope objects for `${name}` must be an object expression containing only references to in-scope values, or a function that returns an object expression containing only references to in-scope values"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=5.1.0"
  - text: "Passing an object as the `scope` property to inline templates has been deprecated. Please pass a function that returns an object expression instead. Usage in: ${filename}"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=5.1.0"
    note: "A warning."
  - text: "Scope functions can only consist of a single return statement which returns an object expression containing references to in-scope values"
    package: "babel-plugin-htmlbars-inline-precompile"
    versions: ">=5.1.0"
  - text: "Scope functions can only consist of a single return statement which returns an object expression containing references to in-scope values"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=1.0.0 <2.0.3"
  - text: "Scope functions must have a single return statement which returns an object expression containing references to in-scope values"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=2.0.3"
  - text: "placeholders inside a tagged template string are not supported"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=1.0.0"
  - text: "${name} should be invoked with at least a single argument (the template string)"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=1.0.0"
  - text: "${name} can only be invoked with 2 arguments: the template string, and any static options"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=1.0.0"
  - text: "${name} can only be invoked with 2 arguments: the template string and any static options"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=2.1.0"
  - text: "Passing an object as the `scope` property to inline templates is no longer supported. Please pass a function that returns an object expression instead."
    package: "babel-plugin-ember-template-compilation"
    versions: ">=1.0.0"
  - text: "${name} does not allow spread element"
    package: "babel-plugin-ember-template-compilation"
    versions: ">=1.0.0"
  - text: "unsupported syntax for `eval` parameter to `template`. It must be an object method or a function."
    package: "babel-plugin-ember-template-compilation"
    versions: ">=2.1.0"
fixes:
  - kind: change-code
    steps: |
      Write the options out, and list the values in `scope` by name.

      ```js
      precompileTemplate(`<Card />`, {
        strictMode: true,
        scope: () => ({ Card }),
      });
      ```

      A template can't have `${…}` in it. In a `.gjs` file, `<template>` does all of this for you.
---

Babel compiles the template while it builds, when no variable has a value yet. It only needs to see the names.
