---
title: "The template compiler gets `null` as the list of locals"
stage: build
messages:
  - text: "Cannot read properties of null (reading 'indexOf')"
    package: "ember-source"
    versions: ">=3.25.0 <3.28.4"
    note: "Often in `@ember/test-helpers/setup-rendering-context.js`."
  - text: "Cannot read property 'indexOf' of null"
    package: "ember-source"
    versions: ">=3.25.0 <3.28.4"
    note: "With old Node versions."
fixes:
  - kind: upgrade-addon
    package: "ember-source"
    version: "^3.28.4"
related:
  - template-compiler-crash
links:
  - title: "emberjs/ember.js issue 19797"
    url: https://github.com/emberjs/ember.js/issues/19797
  - title: "emberjs/ember.js issue 19800"
    url: https://github.com/emberjs/ember.js/issues/19800
---

Another package gave the compiler `null` as the list of local variables, and the compiler did not expect that. Since 3.28.4, Ember leaves the list out when it is empty. Your templates are fine.
