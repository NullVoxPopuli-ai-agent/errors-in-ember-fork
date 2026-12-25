---
title: "Query params are mapped wrong"
stage: runtime
messages:
  - text: "You're not allowed to have more than one controller property map to the same query param key, but both `${scopedPropertyName}` and `${scopedPropertyName}` map to `${urlKey}`. You can fix this by mapping one of the controller properties to a different query param key via the `as` config option, e.g. `${prop}: { as: 'other-${prop}' }`"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You passed the `${presentProp}` query parameter during a transition into ${routeName}, please update to ${urlKey}"
    package: "ember-source"
    versions: ">=2.15.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You passed in `${value}` as the value for `${key}` but `${key}` cannot be an Array"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "[BUG] missing query parameter configuration for ${propName}"
    package: "ember-source"
    versions: ">=4.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Give each query param its own key, and use the key of the URL in links and transitions.

      ```js
      queryParams = [{ page: "p" }];
      // this.router.transitionTo({ queryParams: { p: 2 } });
      ```

      If a parent and a child route both have `page`, name them `parent_page` and `child_page`.
---

Query params of all active routes share one URL, so each key can be there once.
