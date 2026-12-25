---
title: "ember-data does not know the host while rendering on the server"
stage: runtime
messages:
  - text: "You are using Ember Data with no host defined in your adapter. This will attempt to use the host of the FastBoot request, which is not configured for the current host of this request. Please set the hostWhitelist property for in your environment.js. FastBoot Error: ${message}"
    package: "ember-data"
    versions: ">=3.2.0 <5.8.0"
  - text: "You are using Ember Data with no host defined in your adapter. This will attempt to use the host of the FastBoot request, which is not configured for the current host of this request. Please set the hostWhitelist property for in your environment.js. FastBoot Error: ${message}"
    package: "ember-cli-fastboot"
    versions: ">=1.0.0"
  - text: "Trying to fetch with relative url but ember-fetch hasn't finished loading FastBootInfo, see details at https://github.com/ember-cli/ember-fetch#relative-url"
    package: "ember-fetch"
    versions: ">=6.7.2"
fixes:
  - kind: change-code
    steps: |
      Set `host` in the adapter, or allow the host in `config/environment.js`:

      ```js
      fastboot: { hostWhitelist: ["example.com", /^localhost:\d+$/] }
      ```
---

In a browser, `/api/posts` belongs to the host of the page. On the server there is no page.

ember-data 5.3 reads the host before this check. An app without `hostWhitelist` then shows the message of FastBoot itself, `You must provide a hostWhitelist to retrieve the host`.
