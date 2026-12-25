---
title: "FastBoot can't load a Node module"
stage: runtime
messages:
  - text: "Unable to require module '${moduleName}' because it was not in the whitelist."
    package: "fastboot"
    versions: ">=0.0.1 <4.0.0"
  - text: "Unable to require module '${moduleName}' because its package '${packageName}' was not in the whitelist."
    package: "fastboot"
    versions: ">=2.0.0 <4.0.0"
  - text: "Unable to require module '${moduleName}' in Fastboot because it was not explicitly allowed in 'fastbootDependencies' in your package.json."
    package: "fastboot"
    versions: ">=4.0.0"
  - text: "Unable to require module '${moduleName}' in Fastboot because its package '${packageName}' was not explicitly allowed in 'fastbootDependencies' in your package.json."
    package: "fastboot"
    versions: ">=4.0.0"
  - text: "ember-addon.fastBootDependencies has been replaced with ember-addon.fastbootDependencies [addon: ${name}]"
    package: "ember-cli-fastboot"
    versions: ">=1.0.0 <3.2.0"
    note: "A deprecation warning."
  - text: "ember-addon.fastBootDependencies has been replaced with ember-addon.fastbootDependencies [addon: ${name}]"
    package: "ember-cli-fastboot"
    versions: ">=3.2.0"
fixes:
  - kind: change-config
    steps: |
      List it in the app's `package.json`, and install it.

      ```json
      {
        "dependencies": { "node-fetch": "^3.3.2" },
        "fastbootDependencies": ["node-fetch"]
      }
      ```

      Then get it with `FastBoot.require("node-fetch")`. Built-in modules such as `crypto` have to be in the list too.
---

FastBoot runs the app in a closed room, which can reach only what you allow.
