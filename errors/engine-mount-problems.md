---
title: "A mounted engine can't be found"
stage: boot
messages:
  - text: "You used `{{mount '${name}'}}`, but the engine '${name}' can not be found."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to mount the engine '${name}' in your router map, but the engine can not be found."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to mount the engine '${name}', but it is not registered with its parent."
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Invalid engine name '${nameOrDef}' specified, engine name must be either a string, null or undefined."
    package: "ember-source"
    versions: ">=2.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'You can only pass a single positional argument to the {{mount}} helper, e.g. {{mount "chat-engine"}}.'
    package: "ember-source"
    versions: ">=2.15.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'You can only pass a `model` argument to the {{mount}} helper, e.g. {{mount "profile-engine" model=this.profile}}. You passed ${extra}.'
    package: "ember-source"
    versions: ">=3.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "An engine instance's parent must be set via `setEngineParent(engine, parent)` prior to calling `engine.boot()`."
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "The `${name}` engine has no `template:application` to render."
    package: "ember-source"
    versions: ">=7.5.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Check that the name in `this.mount("…")` or `{{mount "…"}}` is the `name` in the engine's `index.js`, and that the engine is in `dependencies` of the app.

      List what the engine needs from the app in `engines` of `app/app.js`:

      ```js
      engines = {
        "admin-engine": { dependencies: { services: ["store"] } },
      };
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
        <template>{{mount "blog"}}</template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

The router looks an engine up as `engine:<name>`. The name in the router, the package and the engine's `index.js` have to agree.
