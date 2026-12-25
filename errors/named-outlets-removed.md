---
title: "Named outlets, `renderTemplate` and `disconnectOutlet` were removed"
stage: build
messages:
  - text: "Named outlets were removed in Ember 4.0. See https://deprecations.emberjs.com/v3.x#toc_route-render-template for guidance on alternative APIs for named outlet use cases. ${sourceInformation}"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Usage of `renderTemplate` is deprecated."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `route-render-template`."
  - text: "Usage of `render` is deprecated. Route: `${routeName}`"
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `route-render-template`."
  - text: "The usage of `disconnectOutlet` is deprecated."
    package: "ember-source"
    versions: ">=3.27.0 <4.0.0"
    note: "A deprecation warning, with the id `route-disconnect-outlet`."
fixes:
  - kind: change-code
    steps: |
      Render the content in the route's own template. To put it somewhere else on the page, use `{{#in-element}}`.

      ```hbs
      {{#in-element this.sidebarElement}}
        <Sidebar />
      {{/in-element}}
      ```
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/routes/application.js: |
        import Route from '@ember/routing/route';

        export default class ApplicationRoute extends Route {
          renderTemplate() {
            this.render('application');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: route-render-template"
    url: https://deprecations.emberjs.com/id/route-render-template
  - title: "Deprecation guide: route-disconnect-outlet"
    url: https://deprecations.emberjs.com/id/route-disconnect-outlet
---

A route could render a template into any `{{outlet "name"}}` of a parent. ember-source 3.27 deprecated that, and 4.0 removed it. Only the plain `{{outlet}}` is left.
