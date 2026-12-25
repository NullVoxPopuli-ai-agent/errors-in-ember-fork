---
title: "FastBoot does not allow the host"
stage: runtime
messages:
  - text: "You must provide a hostWhitelist to retrieve the host"
    package: "fastboot"
    versions: ">=0.0.1"
  - text: "The host header did not match a hostWhitelist entry"
    package: "fastboot"
    versions: ">=0.0.1 <1.0.0"
  - text: "The host header did not match a hostWhitelist entry. Host header: ${host}"
    package: "fastboot"
    versions: ">=1.0.0"
fixes:
  - kind: change-config
    steps: |
      ```js
      // config/environment.js
      fastboot: {
        hostWhitelist: ["example.com", /^localhost:\d+$/],
      }
      ```
---

A visitor can put anything in the `Host` header, so FastBoot only trusts hosts that you name.
