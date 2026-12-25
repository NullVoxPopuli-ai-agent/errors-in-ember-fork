---
title: "The router map has a name that Ember can't use"
stage: boot
messages:
  - text: "'${name}' cannot be used as a route name."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "'${name}' is not a valid route name. It cannot contain a ':'. You may want to use the 'path' option instead."
    package: "ember-source"
    versions: ">=3.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The route '${routeName}' has both a dynamic segment and query param with name '${key}'. Please rename one to avoid collisions."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You may not add a duplicate route named `${name}`."
    package: "ember-source"
    versions: ">=2.11.0 <2.11.3 || >=2.12.0"
  - text: 'Name should not start with "route:"'
    package: "ember-source"
    versions: ">=7.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Do not name a route `basic` or `application`, and do not write a `:` in a name. Put the segment in `path`.

      ```diff
      -this.route("post/:post_id");
      +this.route("post", { path: "/post/:post_id" });
      ```

      If a segment and a query param have the same name, rename one.
---

Route names become file names and lookup keys, so some names are taken or not allowed.
