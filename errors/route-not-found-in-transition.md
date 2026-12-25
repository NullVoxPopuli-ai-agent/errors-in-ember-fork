---
title: "A link or a transition uses a route that does not exist"
stage: runtime
messages:
  - text: "There is no route named ${name}"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "The route ${targetRouteName} was not found"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'The route "${pivotRouteName}" was not found'
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'The route "${pivotRouteName}" is currently not active'
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Use the full name of the route, with the names of its parents.

      ```js
      Router.map(function () {
        this.route("posts", function () {
          this.route("edit", { path: "/:post_id" });
        });
      });

      this.router.transitionTo("posts.edit", post.id);
      ```

      `resetNamespace: true` drops the names of the parents. In an engine, names start from the engine's own routes.
---

The name in `<LinkTo @route>` or `transitionTo` must be the one that the router built, which is not always the file name or the URL.
