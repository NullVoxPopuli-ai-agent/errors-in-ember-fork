---
title: "Ember no longer includes jQuery"
stage: runtime
messages:
  - text: "Using this.$() in a component has been deprecated, consider using this.element"
    package: "ember-source"
    versions: ">=3.9.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-views.curly-components.jquery-element`."
  - text: "Using Ember.$() has been deprecated, use `import jQuery from 'jquery';` instead"
    package: "ember-source"
    versions: ">=3.9.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-views.curly-components.jquery-element`."
  - text: |-
      Setting the `jquery-integration` optional feature flag to `true`, or not providing a setting at all, has been deprecated. You must add the `@ember/optional-features` addon and set this feature to `false`. This warning will become an error in Ember 4.0.0.

      For more information, see the deprecation guide: https://deprecations.emberjs.com/v3.x/#toc_optional-feature-jquery-integration
    package: "ember-source"
    versions: ">=3.26.0 <4.0.0"
    note: "A warning."
  - text: |-
      Setting the `jquery-integration` optional feature flag to `true` was deprecated in Ember 3.x and removed in Ember 4.0.0. You must add the `@ember/optional-features` addon and set this feature to `false`.

      For more information, see the deprecation guide: https://deprecations.emberjs.com/v3.x/#toc_optional-feature-jquery-integration
    package: "ember-source"
    versions: ">=4.0.0 <6.4.0"
  - text: "Accessing jQuery.Event specific properties is deprecated. Either use the ember-jquery-legacy addon to normalize events to native events, or explicitly opt into jQuery integration using @ember/optional-features."
    package: "ember-source"
    versions: ">=3.3.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-views.event-dispatcher.jquery-event`."
  - text: "The integration of jQuery into Ember has been deprecated and will be removed with Ember 4.0. You can either opt-out of using jQuery, or install the `@ember/jquery` addon to provide the jQuery integration. Please consult the deprecation guide for further details: https://emberjs.com/deprecations/v3.x#toc_jquery-apis"
    package: "ember-cli"
    versions: ">=3.9.0 <5.0.0"
    note: "A deprecation warning."
  - text: "Ember will stop including jQuery by default in an upcoming version. If you wish keep using jQuery in your application explicitly add `@ember/jquery` to your package.json"
    package: "ember-cli"
    versions: ">=3.4.1 <3.9.0"
    note: "A deprecation warning."
fixes:
  - kind: change-config
    when: "Your app does not need jQuery"
    steps: |
      Turn the feature off in `config/optional-features.json`:

      ```json
      {
        "jquery-integration": false
      }
      ```
  - kind: change-code
    when: "Your components call `this.$()`"
    steps: |
      Use `this.element` and DOM methods, or a modifier.

      ```diff
      -this.$(".tab").addClass("active");
      +this.element.querySelector(".tab").classList.add("active");
      ```
  - kind: change-code
    when: "You want to keep jQuery for something else"
    steps: |
      Install `jquery` yourself and import it.

      ```js
      import jQuery from "jquery";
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
      config/optional-features.json: |
        {
          "application-template-wrapper": false,
          "jquery-integration": true,
          "template-only-glimmer-components": true
        }
    run: npx ember build --environment=development
---

Ember 3 put `this.$()` on components and `Ember.$` on the global. ember-source 4.0 removed both, and it throws when the `jquery-integration` feature is still on.
