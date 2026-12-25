---
title: "The server returned an empty string"
stage: runtime
messages:
  - text: "The server returned an empty string for ${type} ${url}, which cannot be parsed into a valid JSON. Return either null or {}."
    package: "ember-data"
    versions: ">=2.6.0"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      Answer with status 204 when there is no body. If the status is 200, send `{}` or `null` as JSON.
---

An empty string is not valid JSON.
