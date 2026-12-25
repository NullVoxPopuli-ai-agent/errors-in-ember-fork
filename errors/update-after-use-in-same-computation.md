---
title: Tracked state changed after it was already read in the same render
stage: runtime
messages:
  - text: "You attempted to update `${property}` on `${object}`, but it had already been used previously in the same computation.  Attempting to update a value after using it in a computation can cause logical errors, infinite revalidation bugs, and performance issues, and is not supported."
    package: ember-source
    versions: ">=3.16.0"
    note: Development builds only. The text goes on with where the value was first used.
  - text: "You attempted to update `${object}`, but it had already been used previously in the same computation.  Attempting to update a value after using it in a computation can cause logical errors, infinite revalidation bugs, and performance issues, and is not supported."
    package: ember-source
    versions: ">=3.16.0"
    note: Printed when the tracked state has no property name.
fixes:
  - kind: change-code
    when: The value can be computed from other state
    steps: |
      Replace the assignment with a getter, so that nothing is set while the page renders.

      ```diff
      -@tracked total = 0;
      -
      -get rows() {
      -  this.total = this.args.rows.length;
      -  return this.args.rows;
      -}
      +get total() {
      +  return this.args.rows.length;
      +}
      ```
  - kind: change-code
    when: The value has to be set
    steps: |
      Set it where the change starts, such as in an event handler, and not in a getter, a constructor or a helper.
reproductions:
  - packages:
      ember-source: "7.4.2"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.4.2
    files:
      app/templates/application.gjs: |
        import Component from "@glimmer/component";
        import { tracked } from "@glimmer/tracking";

        export default class Application extends Component {
          @tracked count = 0;

          get next() {
            this.count += 1;
            return this.count;
          }

          <template>{{this.next}}</template>
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
links:
  - title: Autotracking in depth
    url: https://guides.emberjs.com/release/in-depth-topics/autotracking-in-depth/
---

Something read a tracked value while rendering, and then something else in the same render set it. What is already on the page would be out of date, so Ember stops.

The message names the property and the object. In development, the text after it shows which component or template read the value first.
