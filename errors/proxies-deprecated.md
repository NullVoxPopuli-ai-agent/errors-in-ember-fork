---
title: "`ArrayProxy`, `ObjectProxy` and `PromiseProxyMixin` are deprecated"
stage: runtime
messages:
  - text: "`ArrayProxy` is deprecated. Use a tracked array (for example `TrackedArray` from `tracked-built-ins`) or a native `Proxy` instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-array-proxy`."
  - text: "`ObjectProxy` is deprecated. Use tracked properties or a native `Proxy` instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-object-proxy`."
  - text: "`PromiseProxyMixin` is deprecated. Use native `async`/`await` and promises directly, tracking the loading state on your own class instead."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "A deprecation warning, with the id `deprecate-promise-proxy-mixin`."
fixes:
  - kind: change-code
    when: "`ArrayProxy` or `ObjectProxy`"
    steps: |
      Keep the content in a tracked property, and write a getter for what the proxy computed.

      ```js
      import { tracked } from "@glimmer/tracking";

      class People {
        @tracked all = [];

        get sorted() {
          return this.all.toSorted((a, b) => a.name.localeCompare(b.name));
        }
      }
      ```
  - kind: change-code
    when: "`PromiseProxyMixin`"
    steps: |
      Use `getPromiseState` from `reactiveweb`, `TrackedAsyncData` from `ember-async-data`, or keep the loading state in tracked properties.
links:
  - title: "Deprecation guide: deprecate-array-proxy"
    url: https://deprecations.emberjs.com/id/deprecate-array-proxy
  - title: "Deprecation guide: deprecate-object-proxy"
    url: https://deprecations.emberjs.com/id/deprecate-object-proxy
  - title: "Deprecation guide: deprecate-promise-proxy-mixin"
    url: https://deprecations.emberjs.com/id/deprecate-promise-proxy-mixin
---

A proxy hides which object holds the data. ember-source 7.5 deprecated the three proxies, and 8.0 removes them.
