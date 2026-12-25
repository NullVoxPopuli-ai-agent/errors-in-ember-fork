---
title: "A component without a tag has options for its element"
stage: runtime
messages:
  - text: "You cannot use `classNameBindings` on a tag-less component: ${component}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot use `elementId` on a tag-less component: ${component}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot use `attributeBindings` on a tag-less component: ${component}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You can not define a function that handles DOM events in the `${object}` tagless component since it doesn't have any DOM element."
    package: "ember-source"
    versions: ">=2.11.0 <3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You can not define `${eventNames}` function(s) to handle DOM event in the `${object}` tagless component since it doesn't have any DOM element."
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot call `readDOMAttr` on ${object} which does not have an element"
    package: "ember-source"
    versions: ">=3.10.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot use a computed property for the component's `tagName` (${object})."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot use a computed property for the component's `elementId` (${object})."
    package: "ember-source"
    versions: ">=3.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Changing a view's elementId after creation is not allowed"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "You cannot invoke a component with both 'id' and 'elementId' at the same time."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Remove `tagName: ""`, or move the class, the attributes and the event handlers to an element in the template.

      ```hbs
      <div class="card" ...attributes {{on "click" this.open}}>{{yield}}</div>
      ```
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import Component from "@ember/component";

        class Panel extends Component {
          tagName = "";
          classNameBindings = ["active"];
        }

        <template><Panel /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`tagName: ""` means that the component has no wrapper element. Then there is nothing to put a class, an id or an event on.
