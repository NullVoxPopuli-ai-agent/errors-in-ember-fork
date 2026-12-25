---
title: "`{{partial}}` was removed"
stage: build
messages:
  - text: 'The use of `{{partial}}` is deprecated, please refactor the "${templateName}" partial to a component'
    package: "ember-source"
    versions: ">=3.15.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-views.partial`."
fixes:
  - kind: change-code
    steps: |
      Turn the partial into a component, and pass what it reads as arguments.

      ```diff
      -{{partial "user/avatar"}}
      +<User::Avatar @user={{this.user}} />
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
        {{partial "footer"}}
      app/templates/-footer.hbs: |
        Footer
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

A partial could read everything in the template around it, so Ember could not know what it needed. ember-source 3.15 deprecated it, and 4.0 removed it.
