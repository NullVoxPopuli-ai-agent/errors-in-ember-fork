---
title: "Embroider can't find a script or stylesheet in `index.html`"
stage: build
messages:
  - text: 'Could not find app javascript: "${path}" in ${file}. Found the following instead:'
    package: "@embroider/compat"
    versions: ">=0.42.3 <4.0.0"
  - text: 'Could not find app css: "${path}" in ${file}. Found the following instead:'
    package: "@embroider/compat"
    versions: ">=0.42.3 <4.0.0"
  - text: "could not find app javascript in index.html"
    package: "@embroider/compat"
    versions: "<0.42.3"
  - text: "could not find vendor styles in index.html"
    package: "@embroider/compat"
    versions: "<0.42.3"
fixes:
  - kind: change-config
    steps: |
      Put the standard tags back in `app/index.html` and `tests/index.html`, also when the files are empty:

      ```html
      <link rel="stylesheet" href="{{rootURL}}assets/vendor.css">
      <link rel="stylesheet" href="{{rootURL}}assets/my-app.css">
      <script src="{{rootURL}}assets/vendor.js"></script>
      <script src="{{rootURL}}assets/my-app.js"></script>
      ```

      The name is the one in `package.json`.
  - kind: upgrade-addon
    when: "`rootURL` is an empty string"
    package: "@embroider/compat"
    version: ">=2.1.0"
related:
  - rooturl-problems
links:
  - title: "embroider-build/embroider issue 1279"
    url: https://github.com/embroider-build/embroider/issues/1279
  - title: "embroider-build/embroider issue 395"
    url: https://github.com/embroider-build/embroider/issues/395
  - title: "embroider-build/embroider issue 562"
    url: https://github.com/embroider-build/embroider/issues/562
  - title: "emberjs/ember.js issue 19915"
    url: https://github.com/emberjs/ember.js/issues/19915
---

Before Vite, Embroider replaces the tags in `index.html` with its own files. It looks for the exact path, `rootURL` included, and stops when a tag is missing or has another path.
