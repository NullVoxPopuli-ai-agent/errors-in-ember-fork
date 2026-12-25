---
title: "Code used an object after it was destroyed"
stage: runtime
messages:
  - text: "calling set on destroyed object: ${emberUtils}.${keyName} = ${emberUtils}"
    package: "ember-source"
    versions: ">=2.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Attempted to access the computed ${object}.${keyName} on a destroyed object, which is not allowed"
    package: "ember-source"
    versions: ">=3.11.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot create a new tag for `${emberUtils}` after it has been destroyed."
    package: "ember-source"
    versions: ">=2.15.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Cannot create new instances after the owner has been destroyed (you attempted to create ${fullName})"
    package: "ember-source"
    versions: ">=4.3.0"
  - text: "Can not call `.lookup` after the owner has been destroyed"
    package: "ember-source"
    versions: ">=3.16.10 <4.3.0"
  - text: "Can not call `.factoryFor` after the owner has been destroyed"
    package: "ember-source"
    versions: ">=3.16.10 <4.3.0"
  - text: "Can not create new instances after the owner has been destroyed (you attempted to create ${fullName})"
    package: "ember-source"
    versions: ">=3.16.10 <4.3.0"
  - text: "Cannot call `.lookup` after the owner has been destroyed"
    package: "ember-source"
    versions: ">=4.3.0 <4.12.0"
  - text: "Cannot call `.factoryFor` after the owner has been destroyed"
    package: "ember-source"
    versions: ">=4.3.0 <4.12.0"
  - text: "Cannot call `.lookup('${fullName}')` after the owner has been destroyed"
    package: "ember-source"
    versions: ">=4.12.0"
  - text: "Cannot call `.factoryFor('${fullName}')` after the owner has been destroyed"
    package: "ember-source"
    versions: ">=4.12.0"
  - text: "A transition was attempted from '${currentRouteName}' to '${args}' but the application instance has already been destroyed."
    package: "ember-source"
    versions: ">=3.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "Attempted to call .send() with the action '${args}' on the destroyed route '${routeName}'."
    package: "ember-source"
    versions: ">=3.2.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: "You attempted to get the value of a helper after the helper was destroyed, which is not allowed"
    package: "ember-source"
    versions: ">=3.23.0"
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
      this.session.user = user;
      ```

      `isDestroying` stays `true` after the object is destroyed, so one check is enough. An `ember-concurrency` task stops by itself, and needs no check.

      For a timer or a listener, use `registerDestructor(this, () => clearInterval(id))`.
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
        import EmberObject, { set } from "@ember/object";
        import { run as runLoop } from "@ember/runloop";
        import { on } from "@ember/modifier";

        const run = () => {
          const person = EmberObject.create({ name: "Ada" });

          runLoop(() => person.destroy());
          set(person, "name", "Grace");
        };

        <template><button type="button" {{on "click" run}}>Run</button></template>
    run: pnpm dev
    result: Click the button, and look at the browser console.
related:
  - application-already-destroyed
  - ember-data-store-destroyed
---

A component was removed, or a test ended, while a request or a timer was still running. When that finished, the code changed an object that no longer exists, or asked its owner for a service.

An injected service is looked up when the code first reads it. So `this.router` after an `await` can throw `Cannot call .lookup(...)`, even though it looks like a normal property. In a test, the error can show up in a later test, which did nothing wrong.
