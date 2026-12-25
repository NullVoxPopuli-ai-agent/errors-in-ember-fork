---
title: "`attrs` was used in a template"
stage: build
messages:
  - text: "Using {{attrs}} to reference named arguments has been deprecated. {{attrs.${original}}} should be updated to {{@${original}}}. ${loc}"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `attrs-arg-access`."
  - text: "Using {{attrs}} to reference named arguments is not supported. {{attrs.${original}}} should be updated to {{@${original}}}. ${loc}"
    package: "ember-source"
    versions: ">=4.0.0 <5.8.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Using {{attrs}} to reference named arguments is not supported. {{${original}}} should be updated to {{@${original}}}. ${loc}"
    package: "ember-source"
    versions: ">=5.8.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -{{attrs.title}}
      +{{@title}}
      ```
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/attrs-arg-access
---

`attrs` is from before `@` arguments. ember-source 4.0 no longer supports it, and a template that uses it does not compile.
