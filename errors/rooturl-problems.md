---
title: "`rootURL` is missing a slash or does not fit the URL"
stage: boot
messages:
  - text: 'rootURL must end with a trailing forward slash e.g. "/app/"'
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'You must pass a url that begins with the application''s rootURL "${rootURL}"'
    package: "ember-source"
    versions: ">=3.6.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Empty `rootURL` is not supported. Disable history support, or use an absolute `rootURL`"
    package: "ember-cli"
    versions: ">=2.9.0"
    note: "A warning."
  - text: "Using the `baseURL` setting is deprecated, use `rootURL` instead."
    package: "ember-cli"
    versions: ">=2.7.0 <5.0.0"
    note: "A deprecation warning."
  - text: "The `baseURL` and `rootURL` settings should not be used at the same time."
    package: "ember-cli"
    versions: ">=2.7.0 <5.0.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      In `config/environment.js`:

      ```js
      rootURL: "/app/",
      locationType: "history",
      ```

      `router.urlFor` and `router.recognize` give and take URLs that include `rootURL`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/config.js: |
        export default {
          rootURL: "/app",
          locationType: "none",
          APP: {},
        };
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`rootURL` is the folder that the app is served from. It needs a slash at both ends. `baseURL` was its old name.
