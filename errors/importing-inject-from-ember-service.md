---
title: "`inject` from `@ember/service` was removed"
stage: runtime
messages:
  - text: "The API deprecated by importing-inject-from-ember-service was removed in ember-source 7.0.0. The message was: Importing `inject` from `@ember/service` is deprecated. Please import `service` instead.. Please see https://deprecations.emberjs.com/id/importing-inject-from-ember-service for more details."
    package: ember-source
    versions: ">=7.0.0"
    note: An error. It is thrown when the class that calls `inject` is defined.
  - text: "Importing `inject` from `@ember/service` is deprecated. Please import `service` instead."
    package: ember-source
    versions: ">=6.3.0 <7.0.0"
    note: A deprecation warning, in development builds only.
fixes:
  - kind: change-code
    when: The import is in your own code
    steps: |
      Import `service` instead. It works the same way.

      ```diff
      -import { inject as service } from "@ember/service";
      +import { service } from "@ember/service";
      ```
  - kind: upgrade-addon
    when: The import is in `ember-page-title` 8
    package: ember-page-title
    version: "^9.1.0"
  - kind: install-polyfill
    when: The import is in a dependency that you can't upgrade
    package: babel-plugin-undeprecate-inject-from-at-ember-service
    url: https://github.com/NullVoxPopuli/undeprecate-inject-from-at-ember-service
    steps: |
      This Babel plugin rewrites the import for you. Add it to the Babel config that compiles your dependencies. Its README shows the config for `ember-cli-build.js`.
conflicts:
  - packages:
      ember-page-title: ">=8.0.0 <9.0.0"
      ember-source: ">=7.0.0"
reproductions:
  - packages:
      ember-source: "7.4.2"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.4.2
    files:
      app/templates/application.gjs: |
        import Component from "@glimmer/component";
        import { inject } from "@ember/service";

        export default class Application extends Component {
          @inject router;

          <template>{{this.router.currentURL}}</template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
links:
  - title: Deprecation guide
    url: https://deprecations.emberjs.com/id/importing-inject-from-ember-service
---

`@ember/service` exports the same decorator under two names, `inject` and `service`. ember-source 6.3 deprecated `inject`.

ember-source 7 still has the export, so the build passes. The error appears only when something calls it.
