---
title: "An initializer uses the old `container, app` arguments"
stage: boot
messages:
  - text: "The `initialize` method for Application initializer '${name}' should take only one argument - `App`, an instance of an `Application`."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-application.app-initializer-initialize-arguments`."
  - text: "Using `ApplicationInstance.container.lookup` is deprecated. Please use `ApplicationInstance.lookup` instead."
    package: "ember-source"
    versions: ">=2.11.0 <2.15.0"
    note: "A deprecation warning, with the id `ember-application.app-instance-container`."
  - text: "Using the injected `container` is deprecated. Please use the `getOwner` helper instead to access the owner of this object."
    package: "ember-source"
    versions: ">=2.11.0 <2.15.0"
    note: "A deprecation warning, with the id `ember-application.injected-container`."
  - text: "Using the injected `container` is deprecated. Please use the `getOwner` helper to access the owner of this object and then call `${ownerProperty}` instead."
    package: "ember-source"
    versions: ">=2.11.0 <2.15.0"
    note: "A deprecation warning, with the id `ember-application.injected-container`."
  - text: "Using `${typeForMessage}.registry.${deprecatedProperty}` is deprecated. Please use `${typeForMessage}.${nonDeprecatedProperty}` instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.8.0"
    note: "A deprecation warning, with the id `ember-application.app-instance-registry`."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -export function initialize(container, application) {
      -  application.inject("route", "foo", "service:foo");
      +export function initialize(application) {
      +  application.register("service:foo", Foo);
       }
      ```

      An instance initializer gets the application instance, and calls `instance.lookup("service:foo")`.
---

Ember 1.13 split the container from the registry, and initializers have taken one argument since 2.1. ember-source 3.0 removed the old arguments.
