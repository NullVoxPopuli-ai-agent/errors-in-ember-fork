---
title: "The page has more than one `<title>`"
stage: runtime
messages:
  - text: "[ember-page-title]: Multiple title elements found. Check for other addons like ember-cli-head updating <title> as well."
    package: "ember-page-title"
    versions: ">=6.0.3"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Using `{{title}}` helper is deprecated, use `{{page-title}}` instead. ${deprecate}"
    package: "ember-page-title"
    versions: ">=5.2.3 <6.0.0"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      Keep one `<title>` in `index.html`, and set the title only with `{{pageTitle}}` or `{{page-title}}`. Remove `ember-cli-head` or other addons that write a title.
reproductions:
  - packages:
      ember-source: "5.12.0"
      ember-page-title: "8.2.4"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-page-title=8.2.4
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        {{page-title "MyApp"}}
      app/index.html: |
        <!DOCTYPE html>
        <html>
          <head>
            <title>MyApp</title>
            <title>Cart</title>
            {{content-for "head"}}
          </head>
          <body>
            <script src="{{rootURL}}assets/vendor.js"></script>
            <script src="{{rootURL}}assets/my-app.js"></script>
          </body>
        </html>
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

`ember-page-title` changes the `<title>` that is already there. An SVG in the page can have a `<title>` too, but it does not count.
