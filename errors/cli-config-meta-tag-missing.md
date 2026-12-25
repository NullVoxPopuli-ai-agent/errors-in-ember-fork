---
title: "The app can't read its config from the page"
stage: boot
messages:
  - text: 'Could not read config from meta tag with name "${prefix}/config/environment".'
    package: "ember-cli"
    versions: ">=0.1.15"
fixes:
  - kind: change-config
    steps: |
      Keep `{{content-for "head"}}` in the `<head>` of `app/index.html` and `tests/index.html`. If a server makes the page, copy the `<meta name="<app>/config/environment">` tag from the built `index.html`.

      If you serve the scripts without that page, store the config in the script with `storeConfigInMeta: false` in `ember-cli-build.js`.
reproductions:
  - packages:
      ember-source: "4.12.4"
      ember-cli: "4.12.3"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.ember-cli=4.12.3
      npm install --legacy-peer-deps
    files:
      app/index.html: |
        <!DOCTYPE html>
        <html>
          <head>
            <title>MyApp</title>
          </head>
          <body>
            <script src="{{rootURL}}assets/vendor.js"></script>
            <script src="{{rootURL}}assets/my-app.js"></script>
          </body>
        </html>
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

The build writes `config/environment.js` into a `<meta>` tag, and the app reads it when it starts. A content security filter or an HTML minifier can remove the tag too.
