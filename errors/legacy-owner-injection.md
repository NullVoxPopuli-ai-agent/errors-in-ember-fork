---
title: "`getOwner` was used on an object that has no owner"
stage: runtime
messages:
  - text: "You accessed the owner using `getOwner` on an object, but it was not set on that object with `setOwner`. You must use `setOwner` to set the owner on all objects. You cannot use Object.assign()."
    package: "ember-source"
    versions: ">=3.20.7 <4.0.0"
    note: "A deprecation warning, with the id `owner.legacy-owner-injection`."
  - text: "Attempting to lookup an injected property on an object without a container, ensure that the object was instantiated via a container."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Give the object an owner before it reads a service.

      ```js
      import { getOwner, setOwner } from "@ember/owner";

      class Cart {
        @service store;

        constructor(parent) {
          setOwner(this, getOwner(parent));
        }
      }
      ```

      Before ember-source 4.10, import both from `@ember/application`.
related:
  - getowner-setowner-missing-from-ember-owner
---

A service is looked up on the owner of the object. Ember sets the owner on what it creates itself, such as components, routes and services. An object that you make with `new` has none.
