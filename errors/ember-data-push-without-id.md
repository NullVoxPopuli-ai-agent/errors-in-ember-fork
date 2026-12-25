---
title: "The serializer does not fit the response, so a record has no `id`"
stage: runtime
messages:
  - text: "You must include an 'id' for ${modelName} in an object passed to 'push'"
    package: "ember-data"
    versions: ">=3.12.0 <5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Extend the serializer that fits what the server sends, and do not call `normalize` from your own `normalizeResponse`:

      | The response | Import the serializer from |
      | --- | --- |
      | `[{ "id": 1 }]` | `@ember-data/serializer/json` |
      | `{ "tasks": [{ "id": 1 }] }` | `@ember-data/serializer/rest` |
      | `{ "data": [{ "type": "tasks", "id": "1" }] }` | `@ember-data/serializer/json-api` |

      ```js
      import JSONSerializer from "@ember-data/serializer/json";

      export default class TaskSerializer extends JSONSerializer {}
      ```
  - kind: change-code
    steps: |
      If the server uses another name for the id, set `primaryKey = "_id"` in the serializer.
related:
  - ember-data-query-response-shape
links:
  - title: "Forum: Problem with adapter and serializer"
    url: https://discuss.emberjs.com/t/19730
---

The response often does have an `id`, but the serializer looks for it in another place.
