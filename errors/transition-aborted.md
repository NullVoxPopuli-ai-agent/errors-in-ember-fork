---
title: "A transition was aborted"
stage: test
messages:
  - text: "TransitionAborted"
    package: "ember-source"
    versions: ">=3.24.7"
fixes:
  - kind: change-code
    when: "It happens in the app"
    steps: |
      A second transition started before the first one ended. That is normal for a redirect. Call `transitionTo` from the router service without aborting first, and ignore the rejected promise if you await it.

      ```js
      try {
        await this.router.transitionTo("dashboard");
      } catch (error) {
        if (error.name !== "TransitionAborted") throw error;
      }
      ```
  - kind: change-code
    when: "It happens in a test"
    steps: |
      `visit()` rejects when a route aborts the transition and starts another. Remove `transition.abort()` before `this.router.transitionTo(…)`, because the new transition replaces the old one by itself.
---

Ember runs one transition at a time.
