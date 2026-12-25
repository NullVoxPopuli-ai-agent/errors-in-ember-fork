---
title: "A component threw an error, and Ember stopped rendering"
stage: runtime
messages:
  - text: |-
      Error occurred:

      - While rendering:
    package: ember-source
    versions: ">=3.24.0"
    note: "In development builds only. The lines below it list the components, from the outside in."
  - text: "Attempted to rerender, but the Ember application has had an unrecoverable error occur during render. You should reload the application after fixing the cause of the error."
    package: ember-source
    versions: ">=3.23.0"
    note: "A warning, in development builds only."
fixes:
  - kind: change-code
    steps: |
      1. Find the other error in the console. It is printed right after `Error occurred`, and says what went wrong.
      2. Look for the cause in the last component of the list, in its getters, its constructor, or the helpers that its template calls.
      3. Fix it, and reload the page. Ember does not recover by itself.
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
        import Component from "@glimmer/component";
        import { tracked } from "@glimmer/tracking";

        class Clock extends Component {
          @tracked time = 0;

          constructor(...args) {
            super(...args);
            setTimeout(() => this.time++, 500);
          }

          get label() {
            return this.args.format.prefix + this.time;
          }

          <template>{{this.time}} {{this.label}}</template>
        }

        <template><Clock /></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - error-while-processing-route
  - test-helpers-element-not-found
---

These two messages do not say what went wrong. They come with another error, which does.

Ember has no error boundaries. After an error during a render, it does not know what is on the page, so it stops. When tracked data changes later, it prints the second message instead of rendering.
