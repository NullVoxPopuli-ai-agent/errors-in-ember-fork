---
title: "The app can't use its root element"
stage: boot
messages:
  - text: "You cannot use the same root element (${tagName}) multiple times in an Ember.Application"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot make a new Ember.Application using a root element that is a descendent of an existing Ember.Application"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot make a new Ember.Application using a root element that is an ancestor of an existing Ember.Application"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Unable to add 'ember-application' class to root element (${tagName}). Make sure you set rootElement to the body or an element in the body."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Could not find rootElement (${specifiedRootElement})"
    package: "ember-source"
    versions: ">=4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You tried to append to (${selector}) but that isn't in the DOM"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot append to an existing Ember.View."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-config
    steps: |
      Check `APP.rootElement` in `config/environment.js`. The element has to be in the page before the script runs, and only one app can use it. In tests, it must be `"#ember-testing"`.

      If the app starts twice, look for two script tags, or for a hot reload that runs `app.js` again.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      index.html: |
        <!doctype html>
        <html lang="en">
          <body>
            <div id="app"></div>
            <script type="module">
              import Application from "#app/app";
              import environment from "#config";

              Application.create({ ...environment.APP, rootElement: "#app" });
              Application.create({ ...environment.APP, rootElement: "#app" });
            </script>
          </body>
        </html>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

Each Ember app takes over one element of the page, `body` unless you set another.
