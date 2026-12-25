---
title: "`ember-data-model-fragments` is too old for ember-data 3"
stage: boot
messages:
  - text: "_private.ContainerInstanceCache is undefined"
    package: "ember-data-model-fragments"
    versions: ">=2.11.0 <3.0.0"
fixes:
  - kind: realign-dependencies
    packages:
      "ember-data": "^3.0.0"
      "ember-data-model-fragments": ">=3.0.0"
    steps: |
      Its README lists which version fits which version of ember-data.
links:
  - title: "Forum: App no longer runs after upgrading to 3.0"
    url: https://discuss.emberjs.com/t/14268
---

The addon changes private parts of ember-data, so each version fits only some versions of it. ember-data 3 removed the class that this one changes.
