---
title: "ESLint can't find `@babel/eslint-parser/experimental-worker`"
stage: lint
messages:
  - text: 'Package subpath ''./experimental-worker'' is not defined by "exports" in ${path}/@babel/eslint-parser/package.json'
    package: "@babel/eslint-parser"
    versions: ">=8.0.0"
fixes:
  - kind: realign-dependencies
    packages:
      "@babel/core": "^7.29.17"
      "@babel/eslint-parser": "^7.29.17"
    steps: |
      Keep version 7 of both packages, as the blueprint has them. The other Babel plugins of the app need Babel 7 as well.
affects:
  - packages:
      "@babel/eslint-parser": ">=8.0.0"
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@babel/core": "8.1.9"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 @babel/core@8.1.9 @babel/eslint-parser@8
    run: pnpm lint:js
related:
  - babel-8-with-babel-7-plugins
---

The `eslint.config.mjs` of the Ember blueprint imports `@babel/eslint-parser/experimental-worker`. Version 8 of the parser removed that file.

If you only remove `/experimental-worker` from the import, the next run stops at `Requires Babel "^7.0.0-0"`, because of the app's other Babel plugins.
