---
title: '`import Ember from "ember"` was removed in ember-source 7'
stage: runtime
messages:
  - text: "importing ${key} from the 'ember' barrel file is deprecated."
    package: "ember-source"
    versions: ">=6.5.0 <7.0.0"
    note: "A deprecation warning."
  - text: "The API deprecated by ${optionsId} was removed in ember-source ${until}. The message was: ${message}. Please see ${url} for more details."
    package: "ember-source"
    versions: ">=5.9.0"
    note: "The general form of every removed API. The id names the deprecation guide to read."
  - text: '[vite]: Rolldown failed to resolve import "ember" from "${file}".'
    package: vite
    note: "With ember-source 7.0.0 or newer. Seen with vite 8.4.6. The file name shows whether the import is in your app or in an addon."
  - text: "Could not find module `ember` imported from `${module}`"
    package: "loader.js"
    note: "In the browser, in a classic build with ember-source 7."
fixes:
  - kind: upgrade-addon
    when: "The file is in `ember-concurrency`"
    package: "ember-concurrency"
    version: "^5.3.1"
    steps: |
      Every version before 5.0.0 imports `ember`. Version 5 needs `task(async () => {})` and its Babel plugin.
  - kind: realign-dependencies
    when: The file is in a package of the Ember blueprint
    packages:
      "@ember/test-helpers": "^5.8.1"
      "@ember/test-waiters": "^4.1.2"
      "@glimmer/component": "^2.2.1"
      "ember-qunit": "^9.2.1"
    steps: |
      The path can also name `@ember/test-waiters` when another addon brings in an old copy. `pnpm why @ember/test-waiters` shows which one.
  - kind: upgrade-addon
    when: The file is in `ember-intl`
    package: ember-intl
    version: "^9.0.0"
  - kind: migrate-off-addon
    when: The file is in `ember-router-scroll`
    package: ember-router-scroll
    replacement: "@nullvoxpopuli/ember-router-scroll"
    url: https://github.com/NullVoxPopuli/ember-router-scroll
    steps: |
      Install the fork, and change the imports to its name.
  - kind: change-code
    when: "The import is in your own code"
    steps: |
      Import each API from its own module. `npx ember-upgrade --only ember-globals` does this for a whole app.

      ```diff
      -import Ember from "ember";
      -let { computed, get } = Ember;
      +import { computed, get } from "@ember/object";
      ```
  - kind: change-code
    when: "The import is in an addon"
    steps: |
      Upgrade the addon, or replace it. Search `node_modules` for `from 'ember'` to find which one it is.
conflicts:
  - packages:
      "@glimmer/component": "<2.0.0"
      ember-source: ">=7.0.0"
      "@embroider/vite": ">=1.0.0"
  - packages:
      "@ember/test-waiters": "<4.0.0"
      ember-source: ">=7.0.0"
      "@embroider/vite": ">=1.0.0"
  - packages:
      ember-concurrency: "<5.0.0"
      ember-source: ">=7.0.0"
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
        import Ember from 'ember';

        export default class ApplicationRoute extends Route {
          version = Ember.VERSION;
        }
    run: pnpm vite build
  - title: "ember-concurrency 4"
    packages:
      ember-source: "7.5.0"
      "@embroider/vite": "1.8.6"
      ember-concurrency: "4.0.6"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 ember-concurrency@4.0.6
    files:
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { timeout } from 'ember-concurrency';

        export default class ApplicationRoute extends Route {
          model() {
            return timeout(1);
          }
        }
    run: pnpm vite build
links:
  - title: "JavaScript modules API (RFC 176)"
    url: https://rfcs.emberjs.com/id/0176-javascript-module-api
---

The `ember` module put every API on one global object, so nothing could be left out of a build. ember-source 6.5 deprecated it.

When a deprecated API reaches the version that removes it, ember-source throws `The API deprecated by … was removed` with the text of the old deprecation inside.

In a Vite build, an import of `ember` with ember-source 7 stops the build, because the module is gone.
