---
title: "`@embroider/router` needs a newer `ember-resolver`"
stage: build
messages:
  - text: "This version of @embroider/router requires ember-resolver >= 13.1.0"
    package: "@embroider/router"
    versions: ">=3.0.0"
fixes:
  - kind: realign-dependencies
    packages:
      "@embroider/router": ">=3.0.6"
      "ember-resolver": "^13.3.0"
    steps: |
      Upgrade `ember-resolver` in the app.
conflicts:
  - packages:
      "@embroider/router": ">=3.0.0"
      ember-resolver: "<13.1.0"
reproductions:
  - packages:
      ember-cli: "7.5.0"
      ember-source: "7.5.0"
      "@embroider/router": "3.0.6"
      ember-resolver: "13.0.2"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-resolver@13.0.2
    files:
      ember-cli-build.mjs: |
        import { dirname } from 'node:path';
        import { fileURLToPath } from 'node:url';
        import EmberApp from 'ember-cli/lib/broccoli/ember-app.js';
        import { compatBuild } from '@embroider/compat';
        import { buildOnce } from '@embroider/vite';
        import { setConfig } from '@warp-drive/core/build-config';

        export default async function (defaults) {
          const app = new EmberApp(defaults, {});

          setConfig(app, dirname(fileURLToPath(import.meta.url)), { compatWith: '5.8' });

          return compatBuild(app, buildOnce, { splitAtRoutes: ['about'] });
        }
      app/templates/about.gjs: |
        <template>About</template>
      app/router.js: |
        import EmberRouter from '@embroider/router';
        import config from 'my-app/config/environment';

        export default class Router extends EmberRouter {
          location = config.locationType;
          rootURL = config.rootURL;
        }

        Router.map(function () {
          this.route('about');
        });
    run: pnpm start
    result: Open `/about`, and look at the browser console.
---

The router hands lazily loaded routes to the resolver with `addModules`, which `ember-resolver` has since 13.1.
