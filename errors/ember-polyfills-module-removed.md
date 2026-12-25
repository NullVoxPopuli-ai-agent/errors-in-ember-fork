---
title: "`assign` and `merge` from `@ember/polyfills` were removed"
stage: boot
messages:
  - text: "Use of `assign` has been deprecated. Please use `Object.assign` or the spread operator instead."
    package: "ember-source"
    versions: ">=4.0.0"
    note: "A deprecation warning, with the id `ember-polyfills.deprecate-assign`."
  - text: "Use of `merge` has been deprecated. Please use `assign` instead."
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-polyfills.deprecate-merge`."
  - text: "Could not find module `@ember/polyfills` imported from `${module}`"
    package: "loader.js"
  - text: '[vite]: Rolldown failed to resolve import "@ember/polyfills" from "${file}".'
    package: vite
    note: "Reproduced with ember-source 7.5.0. The file name shows whether the import is in your app or in an addon."
fixes:
  - kind: upgrade-addon
    when: "The file is in `ember-page-title`"
    package: ember-page-title
    version: "^9.1.0"
  - kind: upgrade-addon
    when: "The file is in `ember-cookies`, from `ember-simple-auth`"
    package: ember-simple-auth
    version: "^8.5.0"
  - kind: change-code
    when: "The import is in your own code"
    steps: |
      ```diff
      -import { assign } from "@ember/polyfills";
      -let options = assign({}, defaults, given);
      +let options = { ...defaults, ...given };
      ```
  - kind: change-code
    when: "The import is in an addon"
    steps: |
      Upgrade the addon. If there is no newer release, patch the import with `pnpm patch`.
reproductions:
  - packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      vite: "8.4.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git --typescript
      cd my-app
      pnpm add --save-dev ember-source@7.5.0 @embroider/vite@1.8.6 vite@8.4.6
    files:
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { assign } from '@ember/polyfills';

        export default class ApplicationRoute extends Route {
          data = assign({}, { a: 1 });
        }
    run: pnpm vite build
links:
  - title: "Deprecation guide: ember-polyfills-deprecate-assign"
    url: https://deprecations.emberjs.com/id/ember-polyfills-deprecate-assign
  - title: "Deprecation guide: ember-polyfills-deprecate-merge"
    url: https://deprecations.emberjs.com/id/ember-polyfills-deprecate-merge
---

`assign` copied `Object.assign` for browsers that did not have it. ember-source 5.0 removed the whole `@ember/polyfills` module.

In a Vite build, the import stops the build instead.
