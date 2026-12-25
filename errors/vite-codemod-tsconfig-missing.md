---
title: "`ember-vite-codemod` takes a JavaScript app for a TypeScript app"
stage: build
messages:
  - text: "ENOENT: no such file or directory, open 'tsconfig.json'"
    package: ember-vite-codemod
    versions: ">=1.0.0"
    note: "Comes after `Running code replacements...`. Reproduced with 1.9.0."
fixes:
  - kind: change-config
    steps: |
      1. Undo what the codemod changed, with git. It stops in the middle.
      2. Add a `tsconfig.json` that contains only `{}`.
      3. Run the codemod again.
      4. Delete the `tsconfig.json`, and the TypeScript packages that the codemod added, if you do not want them.
reproductions:
  - packages:
      ember-vite-codemod: "1.9.0"
      ember-cli: "5.12.0"
      node: "24.24.0"
    project: |
      npx --yes ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg delete devDependencies.ember-fetch
      npm install --legacy-peer-deps
    files:
      scripts/release.ts: |
        export {};
    run: npx --yes ember-vite-codemod@1.9.0 --skip-git --skip-v2-addon
related:
  - vite-codemod-requirements
  - vite-codemod-dependencies-do-not-install
---

The codemod treats the app as TypeScript when it finds any `.ts` file in the project, not only in `app/`. One script, or another package of a monorepo inside the folder, is enough. It then changes `tsconfig.json`, which a JavaScript app does not have.
