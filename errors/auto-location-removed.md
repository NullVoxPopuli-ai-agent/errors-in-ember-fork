---
title: "The router's `auto` location was removed"
stage: boot
messages:
  - text: "Router location 'auto' is deprecated. Most users will want to set `locationType` to 'history' in config/environment.js for no change in behavior. See deprecation docs for details."
    package: "ember-source"
    versions: ">=4.1.0 <5.0.0"
    note: "A deprecation warning, with the id `deprecate-auto-location`."
  - text: "Calling `create` on Location class is deprecated. Instead, use `container.lookup('location:my-location')` to lookup the location you need."
    package: "ember-source"
    versions: ">=4.1.0 <5.0.0"
    note: "A deprecation warning, with the id `deprecate-auto-location`."
  - text: "The `detect` method on the Location object is deprecated. If you need detection you can run your detection code in app.js, before setting the location type."
    package: "ember-source"
    versions: ">=4.1.0 <5.0.0"
    note: "A deprecation warning, with the id `deprecate-auto-location`."
  - text: "Could not resolve a location class at 'location:${location}'"
    package: "ember-source"
    versions: ">=5.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-config
    steps: |
      Set `locationType` in `config/environment.js`:

      ```diff
      -locationType: "auto",
      +locationType: "history",
      ```

      Tests use `"none"`. A custom location class has to be in `app/locations/`.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-auto-location
---

`auto` chose between the history API and the hash. Every browser that Ember supports has the history API, so ember-source 4.1 deprecated `auto`, and 5.0 removed it.
