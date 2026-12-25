---
title: "A passive event listener called `preventDefault()`"
stage: runtime
messages:
  - text: |-
      You marked this listener as 'passive', meaning that you must not call 'event.preventDefault()':

      ${userProvidedCallback}
    package: "ember-source"
    versions: ">=3.11.0 <5.6.0"
  - text: |-
      You marked this listener as 'passive', meaning that you must not call 'event.preventDefault()':

      {anonymous function}
    package: "ember-source"
    versions: ">=5.6.0"
fixes:
  - kind: change-code
    steps: |
      Remove `passive=true`, or remove the call.

      ```diff
      -<div {{on "wheel" this.zoom passive=true}}>
      +<div {{on "wheel" this.zoom}}>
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
        import { on } from "@ember/modifier";

        const stop = (event) => event.preventDefault();

        <template><button type="button" {{on "click" stop passive=true}}>Stop</button></template>
    run: pnpm dev
    result: Click the button, and look at the browser console.
---

`passive=true` promises the browser that the handler never stops the default action, so that scrolling does not wait for it.
