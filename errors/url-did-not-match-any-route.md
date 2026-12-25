---
title: "The URL does not match any route"
stage: runtime
messages:
  - text: "The URL '${message}' did not match any routes in your application"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "URL ${url} was not recognized"
    package: "ember-source"
    versions: ">=3.6.0"
fixes:
  - kind: change-code
    steps: |
      Check `app/router.js`. To show a page of your own, add a route for everything that is left:

      ```js
      Router.map(function () {
        this.route("not-found", { path: "/*path" });
      });
      ```
  - kind: change-config
    when: "The app is not at the root of the domain"
    steps: |
      Set `rootURL` in `config/environment.js` to the folder that the app is in, with a slash at both ends.
related:
  - rooturl-problems
---

Ember compares the path of the URL with the routes in the router, in order.
