---
title: "The page has more than one `<title>`"
stage: runtime
messages:
  - text: "[ember-page-title]: Multiple title elements found. Check for other addons like ember-cli-head updating <title> as well."
    package: "ember-page-title"
    versions: ">=6.0.3"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Using `{{title}}` helper is deprecated, use `{{page-title}}` instead. ${deprecate}"
    package: "ember-page-title"
    versions: ">=5.2.3 <6.0.0"
    note: "A warning."
fixes:
  - kind: change-code
    steps: |
      Keep one `<title>` in `index.html`, and set the title only with `{{pageTitle}}` or `{{page-title}}`. Remove `ember-cli-head` or other addons that write a title.
---

`ember-page-title` changes the `<title>` that is already there. An SVG in the page can have a `<title>` too, but it does not count.
