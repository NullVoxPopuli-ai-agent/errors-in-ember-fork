---
title: "`store.adapterFor`, `pushPayload` and others are deprecated"
stage: runtime
messages:
  - text: "store.adapterFor is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the adapterFor hook and LegacyNetworkHandler from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.serializerFor is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the serializerFor hook and LegacyNetworkHandler from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.pushPayload is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the pushPayload and serializerFor hooks from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.normalize is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the normalize and serializerFor hooks from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
  - text: "store.serializeRecord is deprecated, please use store.request to perform requests and builders/handlers/utils to produce and process them, or explicitly register the serializeRecord and serializerFor hooks from @ember-data/legacy-compat or @warp-drive/legacy."
    package: "ember-data"
    versions: ">=5.7.0"
    note: "A deprecation warning, with the id `warp-drive:deprecate-legacy-request-methods`."
fixes:
  - kind: change-code
    steps: |
      Use builders and `store.request` in new code.

      ```js
      import { findRecord } from "@ember-data/json-api/request";

      const { content } = await this.store.request(findRecord("post", "1"));
      ```
  - kind: change-config
    when: "You want to keep adapters and serializers for now"
    steps: |
      Make the store with `useLegacyStore` from `@warp-drive/legacy`, which has the old methods.
links:
  - title: "WarpDrive docs"
    url: https://docs.warp-drive.io
---

WarpDrive sends requests through handlers. Adapters and serializers only work through a handler for old code.
