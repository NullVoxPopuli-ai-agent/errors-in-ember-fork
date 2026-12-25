---
title: "`controllerFor` can't find a controller"
stage: runtime
messages:
  - text: "The controller named '${name}' could not be found. Make sure that this route exists and has already been entered at least once. If you are accessing a controller not associated with a route, make sure the controller class is explicitly defined."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Defining `${key}` as an injected controller property on a non-controller (`${debugContainerKey}`) is not allowed."
    package: "ember-source"
    versions: ">=3.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Create the controller file, or move the shared state to a service. A service exists from the start, and a generated controller only exists after its route was entered.
---

`controllerFor` returns only controllers that exist. Ember makes a default controller when a route is entered for the first time.
