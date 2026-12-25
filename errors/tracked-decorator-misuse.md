---
title: "`@tracked` is used in a way that it does not support"
stage: runtime
messages:
  - text: "@tracked can only be used directly as a native decorator. If you're using tracked in classic classes, add parenthesis to call it like a function: tracked()"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The initializer passed to tracked must be a function. Received ${initializer}"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to set a default value for ${key} with the @tracked({ value: 'default' }) syntax. You can only use this syntax with classic classes. For native classes, you can use class initializers: @tracked field = 'default';"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use @tracked on ${key}, but that element is not a class field. @tracked is only usable on class fields. Native getters and setters will autotrack add any tracked fields they encounter, so there is no need mark getters and setters with @tracked."
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The @tracked decorator does not need to be applied to getters. Properties implemented using a getter will recompute automatically when any tracked properties they access change."
    package: "@glimmer/tracking"
    versions: ">=1.0.0"
  - text: "You attempted to use @tracked with arguments ( @tracked(${map}) ), which is no longer necessary nor supported. Dependencies are now automatically tracked, so you can just use `@tracked`."
    package: "@glimmer/tracking"
    versions: ">=1.0.0"
  - text: "You attempted to use @tracked with an argument ( @tracked(${map}) ), which is no longer necessary nor supported. Dependencies are now automatically tracked, so you can just use `@tracked`."
    package: "@glimmer/tracking"
    versions: ">=1.0.0"
  - text: "You attempted to use @tracked(), which is no longer necessary nor supported. Remove the parentheses and you will be good to go!"
    package: "@glimmer/tracking"
    versions: ">=1.0.0"
  - text: "You attempted to use @tracked on ${key}, but that element is not a class field. @tracked is only usable on class fields. Native getters and setters will autotrack add any tracked fields they encounter, so there is no need mark getters and setters with @tracked."
    package: "@glimmer/tracking"
    versions: ">=1.0.0"
fixes:
  - kind: change-code
    steps: |
      Use `@tracked` without parentheses, on a field. A getter does not need it.

      ```diff
      -@tracked("name") fullName;
      -@tracked get label() { return this.name; }
      +@tracked name = "";
      +get label() { return this.name; }
      ```
---

`@tracked` marks one field as something that can change. Everything that reads the field updates by itself, getters included.
