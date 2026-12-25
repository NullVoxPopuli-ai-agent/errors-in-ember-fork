---
title: "The router's `auto` location was removed"
stage: boot
messages:
  - text: "Router location 'auto' is deprecated. Most users will want to set `locationType` to 'history' in config/environment.js for no change in behavior. See deprecation docs for details."
    package: "ember-source"
    versions: ">=4.1.0 <5.0.0"
    note: "A deprecation warning, with the id `deprecate-auto-location`."
  - text: "Calling `create` on Location class is deprecated. Instead, use `container.lookup('location:my-location')` to lookup the location you need."
    package: "ember-source"
    versions: ">=4.1.0 <5.0.0"
    note: "A deprecation warning, with the id `deprecate-auto-location`."
  - text: "The `detect` method on the Location object is deprecated. If you need detection you can run your detection code in app.js, before setting the location type."
    package: "ember-source"
    versions: ">=4.1.0 <5.0.0"
    note: "A deprecation warning, with the id `deprecate-auto-location`."
  - text: "Could not resolve a location class at 'location:${location}'"
    package: "ember-source"
    versions: ">=5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-config
    steps: |
      Set `locationType` in `config/environment.js`:

      ```diff
      -locationType: "auto",
      +locationType: "history",
      ```

      Tests use `"none"`. A custom location class has to be in `app/locations/`.
reproductions:
  - title: "Could not resolve a location class at 'location:${location}'"
    packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/router.js: |
        import EmberRouter from "@embroider/router";
        import config from "#config";

        export default class Router extends EmberRouter {
          location = "auto";
          rootURL = config.rootURL;
        }

        Router.map(function () {

        });
    run: pnpm dev
    result: Open the page, and look at the browser console.
  - title: "Router location 'auto' is deprecated. Most users will want to set `locationType` to…"
    packages:
      ember-source: "4.12.4"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4
      npm install --legacy-peer-deps
    files:
      app/router.js: |
        import EmberRouter from '@ember/routing/router';
        import config from 'my-app/config/environment';

        export default class Router extends EmberRouter {
          location = 'auto';
          rootURL = config.rootURL;
        }

        Router.map(function () {

        });
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-auto-location
---

`auto` chose between the history API and the hash. Every browser that Ember supports has the history API, so ember-source 4.1 deprecated `auto`, and 5.0 removed it.
