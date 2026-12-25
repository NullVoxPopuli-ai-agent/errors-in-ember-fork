---
title: "The browser has an old `index.html` for new assets"
stage: boot
messages:
  - text: "Failed to find a valid digest in the 'integrity' attribute for resource '${url}' with computed SHA-256 integrity '${hash}'. The resource has been blocked."
    package: "ember-cli-sri"
    note: "The text of Chrome."
fixes:
  - kind: change-config
    steps: |
      Do not let anything cache `index.html`. Send `Cache-Control: no-cache` for it from the server and the CDN, and take it out of the cache of a service worker, such as `ember-service-worker-index`.
  - kind: change-config
    when: "It also happens with an empty cache"
    steps: |
      Check that no proxy or CDN changes the files, for example to make them smaller.
related:
  - rooturl-problems
links:
  - title: "Forum: Help with SRI"
    url: https://discuss.emberjs.com/t/18443
---

`ember-cli-sri` writes a hash of each file into `index.html`. After a deploy, an old page with old hashes does not fit the new files, and the browser refuses to run them.
