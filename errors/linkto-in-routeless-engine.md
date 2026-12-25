---
title: "`<LinkTo>` was used in an engine without routes"
stage: runtime
messages:
  - text: "You attempted to use the <LinkTo> component within a routeless engine, this is not supported. If you are using the ember-engines addon, use the <LinkToExternal> component instead. See https://ember-engines.com/docs/links for more info."
    package: "ember-source"
    versions: ">=3.24.0 <6.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to use the <LinkTo> component within a routeless engine, this is not supported. If you are using the ember-engines addon, use the <LinkToExternal> component instead. See https://github.com/ember-engines/ember-engines for more info."
    package: "ember-source"
    versions: ">=6.12.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `{{${name}}}` keyword requires the router, which is not available here. It is only supported in templates rendered by an Ember application (e.g. not via `renderComponent`)."
    package: "ember-source"
    versions: ">=7.3.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      In a routeless engine, use `<LinkToExternal>` from `ember-engines`, or pass the link in from the app. In a component that `renderComponent` renders, write a plain `<a href>`.
---

`<LinkTo>` asks the router for a URL. Here there is no router to ask.
