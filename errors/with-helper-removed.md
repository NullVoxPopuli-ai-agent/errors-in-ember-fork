---
title: "`{{#with}}` was removed"
stage: build
messages:
  - text: "`{{#with}}` is deprecated. ${recommendation} ${sourceInformation}"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-glimmer.with-syntax`."
  - text: "`{{#with}}` takes a single positional argument (the path to alias), received ${params}. ${sourceInformation}"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "`{{#with}}` does not take any named arguments, received ${hash}. ${sourceInformation}"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "`{{#with}}` yields a single block param, received ${blockParams}. ${sourceInformation}"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "{{#with}} cannot receive named parameters, received ${entries}"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
  - text: "{{#with}} can only receive one positional parameter. Received ${count} parameters"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
  - text: "{{#with}} requires a value as its first positional parameter, did not receive any parameters"
    package: "ember-source"
    versions: ">=3.25.0 <5.9.0"
fixes:
  - kind: change-code
    steps: |
      Use `{{#let}}`. `{{#with}}` skipped its block for a falsy value, so add an `{{#if}}` when that matters.

      ```diff
      -{{#with @user.address as |address|}}
      -  {{address.city}}
      -{{/with}}
      +{{#if @user.address}}
      +  {{#let @user.address as |address|}}
      +    {{address.city}}
      +  {{/let}}
      +{{/if}}
      ```
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/ember-glimmer-with-syntax
---

`{{#with}}` mixed two jobs, naming a value and checking it. ember-source 3.26 deprecated it, and 4.0 removed it.
