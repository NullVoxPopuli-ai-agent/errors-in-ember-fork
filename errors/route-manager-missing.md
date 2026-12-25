---
title: "A route class has no route manager"
stage: runtime
messages:
  - text: "No route manager is registered for route '${routeName}'. Use `setRouteManager` to associate a manager with the route class."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Route '${name}' has no RouteManager attached. Use `setRouteManager` to associate one with the route class."
    package: "ember-source"
    versions: ">=7.5.0"
  - text: "{{outlet}} in a component works only under a classic route. Render {{outlet}} in the route template, or pass @outlet={{@outlet}} to the component."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Extend `Route` from `@ember/routing/route`. If you use your own base class, call `setRouteManager` for it. In a component under such a route, render `{{outlet}}` in the route's template, or pass `@outlet={{@outlet}}`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/routes/application.js: |
        export default class ApplicationRoute {}
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

From ember-source 7.5 on, Ember asks a manager how to run each route, in the same way as it does for components.
