---
title: "An optional feature flag has a value that Ember no longer supports"
stage: build
messages:
  - text: "You have configured your application to indicate that it is using the 'octane' edition (via `setEdition('octane')`), but the appropriate Octane features were not enabled:"
    package: "ember-source"
    versions: ">=3.13.4 <6.4.0"
    note: "An error. The list below it names each feature and the command that sets it."
  - text: |-
      The Ember Classic edition has been deprecated. Speciying "classic" in your package.json, or not specifying a value at all, will no longer be supported. You must explicitly set the "ember.edition" property to "octane". This warning will become an error in Ember 4.0.0.

      For more information, see the deprecation guide: https://deprecations.emberjs.com/v3.x/#toc_editions-classic
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A warning."
  - text: |-
      Setting the `application-template-wrapper` optional feature flag to `true`, or not providing a setting at all, has been deprecated. You must add the `@ember/optional-features` addon and set this feature to `false`. You can also run `npx @ember/octanify` to do this. This warning will become an error in Ember 4.0.0.

      For more information, see the deprecation guide: https://deprecations.emberjs.com/v3.x/#toc_optional-feature-application-template-wrapper
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A warning."
  - text: |-
      Setting the `template-only-glimmer-components` optional feature flag to `false`, or not providing a setting at all, has been deprecated. You must add the `@ember/optional-features` addon and set this feature to `true`. You can also run `npx @ember/octanify` to do this. This warning will become an error in Ember 4.0.0.

      For more information, see the deprecation guide: https://deprecations.emberjs.com/v3.x/#toc_optional-feature-template-only-glimmer-components
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A warning."
fixes:
  - kind: change-config
    steps: |
      Install `@ember/optional-features`, and set these values in `config/optional-features.json`:

      ```json
      {
        "application-template-wrapper": false,
        "default-async-observers": true,
        "jquery-integration": false,
        "template-only-glimmer-components": true
      }
      ```

      Set `"ember": { "edition": "octane" }` in `package.json`.

      `application-template-wrapper: false` removes the `<div class="ember-view">` around the app, so check CSS that depends on it. `template-only-glimmer-components: true` does the same for components that have only a template.
reproductions:
  - packages:
      ember-source: "3.28.12"
    project: |
      npx ember-cli@3.28.6 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=3.28.12
      npm install --legacy-peer-deps
    run: |
      npm pkg delete ember.edition
      npx ember build --environment=development
---

These flags let an Ember 3 app turn on Octane's behavior one part at a time. ember-source 4.0 supports only the Octane values.
