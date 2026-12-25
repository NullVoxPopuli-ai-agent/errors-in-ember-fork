---
title: "Bundle caching fails for an addon"
stage: build
messages:
  - text: "[ember-cli] addon bundle caching can only be used on addons that have stable cache keys (previously `${treeType}`, now `${newCacheKey}`; for addon `${realAddonInstanceName}` located at `${root}`)"
    package: "ember-cli"
    versions: ">=3.28.0"
  - text: "[ember-cli] the provided `${relativePathToUtil}` for `ember-addon.perBundleAddonCacheUtil` does not exist"
    package: "ember-cli"
    versions: ">=3.28.0"
  - text: |-
      Addon at path
        ${realPath}
       has 'allowCachingPerBundle' but has no bundleHost
    package: "ember-cli"
    versions: ">=3.28.0"
fixes:
  - kind: change-config
    steps: |
      Turn it off by removing `EMBER_CLI_ADDON_INSTANCE_CACHING` from the environment. Or remove `allowCachingPerBundle` from the addon that the message names.
---

This setting shares the output of an addon between engines. It only works when the addon always gives the same output.
