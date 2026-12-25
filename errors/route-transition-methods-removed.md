---
title: "`transitionTo` and `replaceWith` were removed from routes and controllers"
stage: runtime
messages:
  - text: "Calling ${methodName} on a ${frameworkClass} is deprecated. Use the RouterService instead."
    package: "ember-source"
    versions: ">=3.26.0 <5.0.0"
    note: "A deprecation warning, with the id `routing.transition-methods`."
  - text: "this.transitionTo is not a function"
    package: "ember-source"
    versions: ">=5.0.0"
    note: "The text of the browser."
  - text: "this.transitionToRoute is not a function"
    package: "ember-source"
    versions: ">=5.0.0"
    note: "The text of the browser, in a controller."
fixes:
  - kind: change-code
    steps: |
      Use the router service.

      ```diff
      +import { service } from "@ember/service";

       export default class LoginRoute extends Route {
      +  @service router;
      +
         afterModel() {
      -    this.transitionTo("dashboard");
      +    this.router.transitionTo("dashboard");
         }
       }
      ```
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/routing-transition-methods
---

ember-source 3.26 deprecated these methods in favor of the router service, which works in every class. 5.0 removed them.
