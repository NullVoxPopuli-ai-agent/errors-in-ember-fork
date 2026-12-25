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
---

`passive=true` promises the browser that the handler never stops the default action, so that scrolling does not wait for it.
