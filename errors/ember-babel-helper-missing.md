---
title: "`config/targets.js` includes a browser that this Ember does not support"
stage: boot
messages:
  - text: "(0 , _emberBabel.extends) is not a function"
    package: "ember-source"
    note: "Reported with 5.4."
  - text: "(0 , _emberBabel.createSuper) is not a function"
    package: "ember-source"
    versions: "<3.16.5 || 3.17.0"
    note: "With Babel 7.9 or newer, and Internet Explorer 11 in the targets."
fixes:
  - kind: change-config
    steps: |
      Use a list without old browsers in `config/targets.js`:

      ```diff
      -const browsers = ["last 2 versions and > 0.2%"];
      +const browsers = ["last 1 Chrome versions", "last 1 Firefox versions", "last 1 Safari versions"];
      ```

      If you want to keep your query, add `not dead` and `not iOS < 12` to it. `npx browserslist` with the query shows what it matches.
  - kind: change-config
    when: "The query looks right"
    steps: |
      Update the data about browsers: `npx update-browserslist-db@latest`.
  - kind: upgrade-addon
    when: "The message says `createSuper`"
    package: "ember-source"
    version: "^3.17.1 || ^3.16.5"
related:
  - old-browser-in-targets
links:
  - title: "emberjs/ember.js issue 20572"
    url: https://github.com/emberjs/ember.js/issues/20572
  - title: "emberjs/ember.js issue 18827"
    url: https://github.com/emberjs/ember.js/issues/18827
---

For old browsers, Babel rewrites classes and object spread with small helper functions. ember-source comes with its own set of these helpers, and only has those that its supported browsers need.
