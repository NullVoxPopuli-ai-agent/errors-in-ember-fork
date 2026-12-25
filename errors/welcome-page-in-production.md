---
title: "`<WelcomePage />` is still in a production build"
stage: runtime
messages:
  - text: "Cannot destructure property 'manager' of '${name}' as it is null."
    package: "ember-source"
    note: "The text of the browser. The name is `resolvedDefinition`, or one letter in minified code."
fixes:
  - kind: change-code
    steps: |
      Delete it from `app/templates/application`:

      ```diff
       {{page-title "MyApp"}}

      -<WelcomePage />
       {{outlet}}
      ```

      Then remove `ember-welcome-page` from `package.json`.
  - kind: change-code
    when: "You don't use the welcome page"
    steps: |
      The error means that a component in the template does not exist. Production builds do not name it, so open the same page in a development build.
related:
  - attempted-to-resolve-nothing-was-found
links:
  - title: "emberjs/ember.js issue 19912"
    url: https://github.com/emberjs/ember.js/issues/19912
---

The blueprint of a new app shows a welcome page. The addon leaves the component out of production builds on purpose, so that nobody deploys it.
