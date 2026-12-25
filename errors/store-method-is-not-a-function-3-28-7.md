---
title: "`this.store` is a wrapper in Ember 3.28.7"
stage: runtime
messages:
  - text: "this.store.${method} is not a function"
    package: "ember-source"
    versions: "3.28.7"
    note: "For example `findAll`. Only when the class has `@service store`."
fixes:
  - kind: upgrade-addon
    package: "ember-source"
    version: "^3.28.8"
related:
  - implicit-injections-removed
links:
  - title: "emberjs/ember.js issue 19867"
    url: https://github.com/emberjs/ember.js/issues/19867
---

Ember 3.28 warns when a route or a controller uses the store without `@service store`. In 3.28.7, the code for that warning replaced the store in classes that do have `@service store`. Keep the `@service store` line, because Ember 4 needs it.
