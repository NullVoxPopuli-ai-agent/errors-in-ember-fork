---
title: "Initializers wait for each other"
stage: boot
messages:
  - text: "cycle detected: ${value} <- ${value}"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "cycle detected: ${value} <- ${key} <- ${value}"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "cycle detected: ${value}"
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Follow the names in the message, and remove one `before` or `after` in the loop.
---

Initializer A runs after B, and B runs after A. Neither can be first.
