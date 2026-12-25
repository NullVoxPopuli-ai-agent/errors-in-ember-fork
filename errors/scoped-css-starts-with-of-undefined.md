---
title: "ember-scoped-css needs ember-cli-htmlbars 6 in Ember 3.28"
stage: build
messages:
  - text: "Cannot read properties of undefined (reading 'startsWith')"
    package: "ember-scoped-css"
    versions: ">=0.19.0"
    note: "In a `Template Compiler Error (TemplateCompiler)`. The stack trace has `isRelevantFile` in ember-scoped-css."
fixes:
  - kind: realign-dependencies
    packages:
      ember-cli-htmlbars: "^6.3.0"
    steps: |
      The styles then apply, in an app with ember-source 3.28.12 and ember-auto-import 2.
affects:
  - packages:
      ember-scoped-css: ">=0.19.0 <1.0.0"
      ember-cli-htmlbars: "<6.0.0"
conflicts:
  - packages:
      ember-scoped-css: ">=0.19.0 <1.0.0"
      ember-cli-htmlbars: "<6.0.0"
reproductions:
  - packages:
      ember-source: "3.28.12"
      ember-auto-import: "2.10.0"
      ember-scoped-css: "0.24.3"
      ember-scoped-css-compat: "10.2.3"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
      npm install --legacy-peer-deps --save-dev ember-auto-import@2.10.0 webpack@5.114.3 ember-scoped-css@0.24.3 ember-scoped-css-compat@10.2.3
    run: npx ember build
related:
  - v2-addon-needs-auto-import
links:
  - title: "ember-scoped-css: which versions fit together"
    url: https://github.com/auditboard/ember-scoped-css#compatibility
---

ember-scoped-css asks the template compiler for the path of the file, to find the CSS next to it. ember-cli-htmlbars 5, which an Ember 3.28 app starts with, does not tell it the path.
