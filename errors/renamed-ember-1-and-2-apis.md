---
title: "An API from Ember 1 or 2 was removed in Ember 3"
stage: runtime
messages:
  - text: "this.resource() is deprecated. Use this.route('name', { resetNamespace: true }, function () {}) instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-routing.router-resource`."
  - text: "`Enumerable#contains` is deprecated, use `Enumerable#includes` instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-runtime.enumerable-contains`."
  - text: "Ember.String.fmt is deprecated, use ES6 template strings instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-string-utils.fmt`."
  - text: "Ember.K is deprecated in favor of defining a function inline."
    package: "ember-source"
    versions: ">=2.12.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-metal.ember-k`."
  - text: "Ember.required is deprecated as its behavior is inconsistent and unreliable."
    package: "ember-source"
    versions: ">=2.11.0 <3.2.0"
    note: "A deprecation warning, with the id `ember-metal.required`."
  - text: "Usage of `Ember.immediateObserver` is deprecated, use `Ember.observer` instead."
    package: "ember-source"
    versions: ">=2.11.0 <2.16.4"
    note: "A deprecation warning, with the id `ember-metal.immediate-observer`."
  - text: "Usage of `Ember.immediateObserver` is deprecated, use `observer` instead."
    package: "ember-source"
    versions: ">=2.16.4 <3.0.0"
    note: "A deprecation warning, with the id `ember-metal.immediate-observer`."
  - text: "Usage of Ember.Backburner is deprecated."
    package: "ember-source"
    versions: ">=2.11.0 <2.15.0"
    note: "A deprecation warning, with the id `ember-metal.ember-backburner`."
  - text: "Ember.Handlebars.SafeString is deprecated in favor of Ember.String.htmlSafe"
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-htmlbars.ember-handlebars-safestring`."
  - text: "`Ember.Freezable` is deprecated, use `Object.freeze` instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-runtime.freezable-init`."
  - text: "`frozenCopy` is deprecated, use `Object.freeze` instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-runtime.frozen-copy`."
  - text: "Specifying `defaultLayout` to ${object} is deprecated. Please use `layout` instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-views.component.defaultLayout`."
  - text: "Do not specify `content` on a Controller, use `model` instead."
    package: "ember-source"
    versions: ">=2.11.0 <2.16.0"
    note: "A deprecation warning, with the id `ember-runtime.will-merge-mixin`."
  - text: "Ember.MODEL_FACTORY_INJECTIONS is no longer required"
    package: "ember-source"
    versions: ">=2.13.4 <3.2.0"
    note: "A deprecation warning, with the id `ember-metal.model_factory_injections`."
  - text: 'Using "_lookupFactory" is deprecated. Please use container.factoryFor instead.'
    package: "ember-source"
    versions: ">=2.12.0 <2.15.0"
    note: "A deprecation warning, with the id `container-lookupFactory`."
  - text: "The `${toPath}` property of `${object}` is an `Ember.Binding` connected to `${fromPath}`, but `Ember.Binding` is deprecated. Since you are binding to a global consider using a service instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-metal.binding`."
  - text: "The `${toPath}` property of `${object}` is an `Ember.Binding` connected to `${fromPath}`, but `Ember.Binding` is deprecated. Since you are using a `oneWay` binding consider using a `readOnly` computed property instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-metal.binding`."
  - text: "The `${toPath}` property of `${object}` is an `Ember.Binding` connected to `${fromPath}`, but `Ember.Binding` is deprecated. Consider using an `alias` computed property instead."
    package: "ember-source"
    versions: ">=2.11.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-metal.binding`."
fixes:
  - kind: change-code
    when: "The code is yours"
    steps: |
      | Old | New |
      | --- | --- |
      | `this.resource("posts")` | `this.route("posts", { resetNamespace: true })` |
      | `array.contains(x)` | `array.includes(x)` |
      | `Ember.String.fmt("%@", x)` | a template literal |
      | `Ember.K` | `() => {}` |
      | `Ember.immediateObserver` | `observer` |
      | `new Ember.Handlebars.SafeString(x)` | `htmlSafe(x)` |
      | `Ember.Freezable` | `Object.freeze` |
      | `defaultLayout` | `layout` |
      | `_lookupFactory(name)` | `factoryFor(name).class` |
      | `Ember.Binding`, `fooBinding` | `alias`, or `@tracked` and a getter |
  - kind: change-code
    when: "The code is in an addon"
    steps: |
      The addon was last changed for Ember 2. Replace it, because no later Ember runs it.
reproductions:
  - packages:
      ember-source: "2.18.2"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2
      npm install --legacy-peer-deps
    files:
      app/initializers/run.js: |
        import { A } from '@ember/array';

        export default {
          name: 'run',

          initialize() {
            return A(['Ada']).contains('Ada');
          },
        };
    run: npx ember serve
    result: Open the page, and look at the browser console.
links:
  - title: "Deprecation guide: ember-runtime-enumerable-contains"
    url: https://deprecations.emberjs.com/id/ember-runtime-enumerable-contains
  - title: "Deprecation guide: ember-metal-ember-backburner"
    url: https://deprecations.emberjs.com/id/ember-metal-ember-backburner
---

ember-source 2.18 was the last version with these. Upgrade one LTS at a time, and fix the deprecations of each before the next: 2.18, 3.4, 3.8, 3.12, 3.16, 3.20, 3.24, 3.28, 4.4, and on.
