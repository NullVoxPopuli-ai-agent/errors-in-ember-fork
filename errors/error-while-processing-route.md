---
title: "A route threw an error while the app opened it"
stage: runtime
messages:
  - text: "Error while processing route: ${route} ${message}"
    package: ember-source
    versions: ">=2.11.0"
    note: "The original message and its stack come after the name of the route."
fixes:
  - kind: change-code
    steps: |
      Search for the text that comes after the name of the route. The first line of the stack that names a file of your app shows where it happened.

      The named route is the one that the app was going to, such as `posts.index`. The error can come from any route above it too, such as `application`. Look at `beforeModel`, `model`, `afterModel`, and the services that they use.
  - kind: change-code
    when: The error can happen in normal use, such as a failed request
    steps: |
      Add an `error` template next to the route, such as `app/templates/posts/error.gjs`. Ember shows it with the error as `@model`. The console still has the message.
    url: https://guides.emberjs.com/release/routing/loading-and-error-substates/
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
        import Route from "@ember/routing/route";

        export default class ApplicationRoute extends Route {
          model() {
            throw new Error("Oops");
          }
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - render-error-aftermath
  - transition-aborted
links:
  - title: "Guides: loading and error substates"
    url: https://guides.emberjs.com/release/routing/loading-and-error-substates/
---

The router prints this when a hook of a route throws, or returns a promise that rejects. Without an error template, the page stays empty, or on the route before.

The first part is the same for every error. The part after the name of the route is the one to look up.
