---
title: "The application was used after it was destroyed"
stage: test
messages:
  - text: "You cannot build new instances of this application since it has already been destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot build new instances of this application since it is being destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot defer readiness since the `ready()` hook has already been called."
    package: "ember-source"
    versions: ">=2.11.0 <3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot defer readiness since application has already destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot defer readiness since the application is being destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot defer readiness since the `ready()` hook has already been called"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot advance readiness since application has already destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot advance readiness since the application is being destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot advance readiness since the `ready()` hook has already been called"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot boot this application since it has already been destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot boot this application since it is being destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot reset this application since it has already been destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot reset this application since it is being destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot visit this application since it has already been destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You cannot visit this application since it is being destroyed"
    package: "ember-source"
    versions: ">=3.19.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      Calling reset() on instances of `Application` is not
                  supported when globals mode is disabled; call `visit()` to
                  create new `ApplicationInstance`s and dispose them
                  via their `destroy()` method instead.
    package: "ember-source"
    versions: ">=3.0.0 <7.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: |-
      Calling reset() on instances of `Application` is not
                  supported when autoboot is disabled; call `visit()` to
                  create new `ApplicationInstance`s and dispose them
                  via their `destroy()` method instead.
    package: "ember-source"
    versions: ">=7.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    when: "A test ends while async code still runs"
    steps: |
      Wait for the async work before the test ends:

      ```diff
       test("saves the user", async function (assert) {
         await render(<template><SaveButton /></template>);
         document.querySelector("button").click();
      +  await settled();
       });
      ```

      `settled` comes from `@ember/test-helpers`. `await click(...)`, `await render(...)` and `await visit(...)` already call it.

      `settled()` only waits for work that it knows about. It does not see a plain promise or `await`, so wrap that in the app code:

      ```js
      import { waitForPromise } from "@ember/test-waiters";

      const user = await waitForPromise(fetchUser());
      ```
  - kind: change-code
    when: "Async code uses the container after an `await`"
    steps: |
      After every `await`, check that the object still exists before you use a service, the owner or anything else from the container:

      ```js
      import { isDestroying } from "@ember/destroyable";

      const user = await fetchUser();
      if (isDestroying(this)) return;
      this.router.transitionTo("user", user.id);
      ```

      `isDestroying` stays `true` after the object is destroyed, so one check is enough. An `ember-concurrency` task stops by itself, and needs no check.
  - kind: change-code
    when: "You call `Application.create()` or `destroy()` yourself"
    steps: |
      Create a new application for each test, and do not share the result between tests. `setupApplicationTest` handles this for you.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/routes/application.js: |
        import Route from "@ember/routing/route";
        import { getOwner } from "@ember/owner";

        export default class ApplicationRoute extends Route {
          afterModel() {
            const { application } = getOwner(this);

            application.destroy();
            application.buildInstance();
          }
        }
    run: pnpm dev
    result: Open the page, and look at the browser console.
related:
  - set-on-destroyed-object
  - ember-data-store-destroyed
---

Usually async code is still running when a test ends. The test destroys the app, then the code continues after its `await` and uses something that no longer exists. The error can show up in a later test, which did nothing wrong.
