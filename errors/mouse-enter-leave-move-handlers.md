---
title: "`mouseEnter`, `mouseLeave` or `mouseMove` on a classic component"
stage: runtime
messages:
  - text: "Using `mouseEnter` event handler methods in components has been deprecated."
    package: "ember-source"
    versions: ">=3.13.0 <3.14.3"
    note: "A deprecation warning, with the id `ember-views.event-dispatcher.mouseenter-leave-move`."
  - text: "Using `mouseLeave` event handler methods in components has been deprecated."
    package: "ember-source"
    versions: ">=3.13.0 <3.14.3"
    note: "A deprecation warning, with the id `ember-views.event-dispatcher.mouseenter-leave-move`."
  - text: "Using `mouseMove` event handler methods in components has been deprecated."
    package: "ember-source"
    versions: ">=3.13.0 <3.14.3"
    note: "A deprecation warning, with the id `ember-views.event-dispatcher.mouseenter-leave-move`."
  - text: "${object}: Using `mouseEnter` event handler methods in components has been deprecated."
    package: "ember-source"
    versions: ">=3.14.3 <4.0.0"
    note: "A deprecation warning, with the id `ember-views.event-dispatcher.mouseenter-leave-move`."
  - text: "${object}: Using `mouseLeave` event handler methods in components has been deprecated."
    package: "ember-source"
    versions: ">=3.14.3 <4.0.0"
    note: "A deprecation warning, with the id `ember-views.event-dispatcher.mouseenter-leave-move`."
  - text: "${object}: Using `mouseMove` event handler methods in components has been deprecated."
    package: "ember-source"
    versions: ">=3.14.3 <4.0.0"
    note: "A deprecation warning, with the id `ember-views.event-dispatcher.mouseenter-leave-move`."
  - text: "Using the `{{action}}` modifier with `${eventName}` events has been deprecated."
    package: "ember-source"
    versions: ">=3.13.0 <4.0.0"
    note: "A deprecation warning, with the id `ember-views.event-dispatcher.mouseenter-leave-move`."
fixes:
  - kind: change-code
    steps: |
      Add the listener with `{{on}}`, on the element that needs it.

      ```hbs
      <div {{on "mouseenter" this.show}} {{on "mouseleave" this.hide}}>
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
        <Panel>Panel</Panel>
      app/components/panel.js: |
        import Component from '@ember/component';

        export default Component.extend({
          mouseEnter() {},
        });
    run: npx ember serve
    result: Open the page, and look at the browser console.
---

Ember had to listen for every mouse move on the page to support these methods. ember-source 4.0 removed them.
