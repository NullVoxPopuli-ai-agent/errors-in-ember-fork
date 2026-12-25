---
title: "Work was scheduled in a run loop queue that does not exist"
stage: runtime
messages:
  - text: "You attempted to schedule an action in a queue (${name}) that doesn't exist"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "You attempted to schedule an action in a queue (${name}) for a method that doesn't exist"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Scheduling into the '${queue}' run loop queue is deprecated."
    package: "ember-source"
    versions: ">=3.0.0 <3.11.0"
    note: "A deprecation warning, with the id `ember-metal.run.sync`."
  - text: "end called without begin"
    package: "ember-source"
    versions: ">=2.14.0"
fixes:
  - kind: change-code
    steps: |
      Use one of `actions`, `routerTransitions`, `render`, `afterRender` or `destroy`.

      ```diff
      -schedule("sync", this, this.update);
      +schedule("actions", this, this.update);
      ```

      "for a method that doesn't exist" means that the function you passed is undefined.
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
        import { schedule } from "@ember/runloop";
        import { on } from "@ember/modifier";

        const run = () => schedule("sync", () => {});

        <template><button type="button" {{on "click" run}}>Run</button></template>
    run: pnpm dev
    result: Click the button, and look at the browser console.
---

The run loop has a fixed set of queues. The `sync` queue was removed after ember-source 3.10.
