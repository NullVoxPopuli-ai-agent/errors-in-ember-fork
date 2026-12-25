---
title: "An old addon needs `@ember/string`, and Embroider can't find it"
stage: build
messages:
  - text: '${addon} is trying to import the emberVirtualPeerDep "@ember/string", but it seems to be missing'
    package: "@embroider/core"
    note: "Also when the app has `@ember/string` 4. Reproduced with ember-metrics 1.5.2, ember-resolver 8.1.0 and liquid-fire 0.34.0, and @embroider/core 4.6.11."
  - text: '${addon} is trying to import the emberVirtualPeerDep "@glimmer/component", but it seems to be missing'
    package: "@embroider/core"
    note: "The app does not have `@glimmer/component` in `package.json`. Install `^2.2.1`."
fixes:
  - kind: upgrade-addon
    when: "The addon is `ember-metrics`"
    package: ember-metrics
    version: "^3.0.0"
  - kind: upgrade-addon
    when: "The addon is `ember-resolver`"
    package: ember-resolver
    version: "^13.2.0"
  - kind: upgrade-addon
    when: "The addon is `liquid-fire`"
    package: liquid-fire
    version: "^0.37.1"
  - kind: realign-dependencies
    when: The addon has no newer release
    packages:
      "@ember/string": "^3.1.1"
    steps: |
      Install it in the app. This worked for `ember-metrics` 1.5.2. It did not for `ember-resolver` 8, which then fails on the removed `ember` module. `packageExtensions` in pnpm did not help for this package.
related:
  - embroider-missing-dependency
  - importing-from-the-ember-barrel-file
---

ember-source used to have `@ember/string` inside, so old addons import it without a dependency on it. Embroider covers for that by looking for the package among the Ember addons of the app. `@ember/string` 3 is an Ember addon. Version 4 is a plain package, so Embroider does not find it there.
