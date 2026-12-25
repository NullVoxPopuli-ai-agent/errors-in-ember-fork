---
title: "`this.store` and other injected properties are undefined"
stage: runtime
messages:
  - text: "A value for the `store` property was injected onto a route via the owner API. Implicit injection via the owner API is now deprecated, please add an explicit injection for this value. If the injected value is a service, consider using the @service decorator."
    package: "ember-source"
    versions: ">=3.28.12 <4.0.0"
    note: "A deprecation warning, with the id `implicit-injections`."
  - text: "As of Ember 4.0.0, owner.inject no longer injects values into resolved instances, and calling the method has been deprecated. Since this method no longer does anything, it is fully safe to remove this injection. As an alternative to this API, you can refactor to explicitly inject `${property}` on `${fullName}`, or look it up directly using the `getOwner` API."
    package: "ember-source"
    versions: ">=4.0.0 <5.0.0"
    note: "A deprecation warning, with the id `remove-owner-inject`."
  - text: "Cannot read properties of undefined (reading 'findRecord')"
    package: "ember-source"
    versions: ">=4.0.0"
    note: "The text of the browser. `this.store` is undefined in a route or a controller."
fixes:
  - kind: change-code
    when: "Your class uses the property"
    steps: |
      Inject the service in each class that reads it.

      ```diff
       import Route from "@ember/routing/route";
      +import { service } from "@ember/service";

       export default class PostsRoute extends Route {
      +  @service store;
      +
         model() {
           return this.store.findAll("post");
         }
       }
      ```
  - kind: change-code
    when: "Your app calls `application.inject()` in an initializer"
    steps: |
      Delete the call. Turn the injected object into a service, and inject it where it is used.
links:
  - title: "Deprecation guide: implicit-injections"
    url: https://deprecations.emberjs.com/id/implicit-injections
---

ember-data used to put `store` on every route and controller through `owner.inject`. ember-source 3.28 deprecated this, and from 4.0 on `inject` does nothing.
