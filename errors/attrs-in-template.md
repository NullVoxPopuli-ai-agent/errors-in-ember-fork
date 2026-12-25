---
title: "`attrs` was used in a template"
stage: build
messages:
  - text: "Using {{attrs}} to reference named arguments has been deprecated. {{attrs.${original}}} should be updated to {{@${original}}}. ${loc}"
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A deprecation warning, with the id `attrs-arg-access`."
  - text: "Using {{attrs}} to reference named arguments is not supported. {{attrs.${original}}} should be updated to {{@${original}}}. ${loc}"
    package: "ember-source"
    versions: ">=4.0.0 <5.8.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Using {{attrs}} to reference named arguments is not supported. {{${original}}} should be updated to {{@${original}}}. ${loc}"
    package: "ember-source"
    versions: ">=5.8.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      ```diff
      -{{attrs.title}}
      +{{@title}}
      ```
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        <Panel @name="Ada" />
      app/components/panel.hbs: |
        {{attrs.name}}
    run: npx ember serve
    result: Open the page, and look at the terminal.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/attrs-arg-access
---

`attrs` is from before `@` arguments. ember-source 4.0 no longer supports it, and a template that uses it does not compile.
