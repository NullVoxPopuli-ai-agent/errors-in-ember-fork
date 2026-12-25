---
title: "`ember-cli-typescript` can't find its config, or type checking failed"
stage: types
messages:
  - text: "Unable to locate `tsconfig.json`"
    package: "ember-cli-typescript"
    versions: ">=2.0.0"
  - text: "Unable to locate tsconfig.json for project at ${projectRoot}"
    package: "ember-cli-typescript"
    versions: ">=2.0.0"
  - text: "No tsconfig.json found; skipping TypeScript compilation."
    package: "ember-cli-typescript"
    versions: ">=1.1.0 <2.0.0"
    note: "A warning."
  - text: |-
      Failed to instantiate TypeScript preprocessor, probably due to an invalid tsconfig.json. Please fix or run `ember generate ember-cli-typescript`.
      ${ex}
    package: "ember-cli-typescript"
    versions: ">=1.0.6 <1.1.0"
  - text: "Typechecking failed"
    package: "ember-cli-typescript"
    versions: ">=2.0.0"
  - text: "ember-cli-typescript requires ember-cli-babel ^7.1.0, but you have version ${version} installed; your TypeScript files may not be transpiled correctly."
    package: "ember-cli-typescript"
    versions: ">=2.0.0 <3.0.0"
    note: "A warning."
  - text: "ember-cli-typescript requires ember-cli-babel ^7.1.0, but you have no instance of ember-cli-babel installed; your TypeScript files may not be transpiled correctly."
    package: "ember-cli-typescript"
    versions: ">=2.0.0 <3.0.0"
    note: "A warning."
  - text: "ember-cli-typescript requires ember-cli-babel ^7.7.3, but you have version ${version} installed; your TypeScript files may not be transpiled correctly."
    package: "ember-cli-typescript"
    versions: ">=3.0.0 <4.0.0 || >=4.2.0 <4.2.1"
    note: "A warning."
  - text: "ember-cli-typescript requires ember-cli-babel ^7.7.3, but you have no instance of ember-cli-babel installed; your TypeScript files may not be transpiled correctly."
    package: "ember-cli-typescript"
    versions: ">=3.0.0 <4.0.0 || >=4.2.0 <4.2.1"
    note: "A warning."
  - text: "ember-cli-typescript requires ember-cli-babel ^7.17.0, but you have version ${version} installed; your TypeScript files may not be transpiled correctly."
    package: "ember-cli-typescript"
    versions: ">=4.0.0"
    note: "A warning."
  - text: "ember-cli-typescript requires ember-cli-babel ^7.17.0, but you have no instance of ember-cli-babel installed; your TypeScript files may not be transpiled correctly."
    package: "ember-cli-typescript"
    versions: ">=4.0.0 <5.1.1"
    note: "A warning."
  - text: "ember-cli-typescript requires ember-cli-babel ^7.17.0, but you have no instance of ember-cli-babel installed in your dependencies (check if it's in devDependencies instead?); your TypeScript files may not be transpiled correctly."
    package: "ember-cli-typescript"
    versions: ">=5.1.1"
    note: "A warning."
  - text: |-
      found .ts files in ${root}/app
      ember-cli-typescript only compiles files in an addon's `addon` folder; see https://github.com/typed-ember/ember-cli-typescript/issues/562
    package: "ember-cli-typescript"
    versions: ">=2.0.0"
    note: "A warning."
  - text: "`ember-cli-typescript` should be included in your `dependencies`, not `devDependencies`"
    package: "ember-cli-typescript"
    versions: ">=2.0.0"
    note: "A warning."
  - text: |-
      Detected collisions between .js and .ts files of the same name. This can result in nondeterministic build output; see https://git.io/JvIwo for more information.
        - ${collisions}
    package: "ember-cli-typescript"
    versions: ">=3.1.4"
    note: "A warning."
  - text: "Missing trailing '*' in path mapping: ${physicalPath}"
    package: "ember-cli-typescript"
    versions: ">=2.0.0"
fixes:
  - kind: migrate-off-addon
    package: "ember-cli-typescript"
    replacement: "ember-cli-babel"
    steps: |
      Remove the package. `ember-cli-babel` 8 compiles TypeScript by itself:

      ```js
      // ember-cli-build.js
      new EmberApp(defaults, { "ember-cli-babel": { enableTypeScriptTransform: true } });
      ```

      Extend `@tsconfig/ember` (classic) or `@ember/app-tsconfig` (Vite) in `tsconfig.json`, and check types with `ember-tsc --noEmit`. Two files with the same name, such as `user.js` and `user.ts`, still have to become one.
reproductions:
  - packages:
      ember-source: "3.28.12"
      ember-cli-typescript: "5.3.0"
      typescript: "4.9.5"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    run: |
      npm install --legacy-peer-deps ember-cli-typescript@5.3.0 typescript@4.9.5
      npx ember build
links:
  - title: "TypeScript in the Ember guides"
    url: https://guides.emberjs.com/release/typescript/
---

`ember-cli-typescript` is not needed since ember-cli 4.12 and `ember-cli-babel` 8.
