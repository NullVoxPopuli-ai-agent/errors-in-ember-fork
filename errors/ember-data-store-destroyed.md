---
title: "The store was used after it was destroyed"
stage: test
messages:
  - text: "Attempted to call store.${method}(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=3.4.4 <4.3.0"
    note: "A deprecation warning, with the id `ember-data:method-calls-on-destroyed-store`."
  - text: "Attempted to call store.${method}(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=3.4.4"
  - text: "Attempted to call store.adapterFor(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Attempted to call store.serializerFor(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Attempted to call store.normalize(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Attempted to call store.pushPayload(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Attempted to call store.modelFor(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.3.13"
  - text: "Attempted to call store.findRecord(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.7.0"
  - text: "Attempted to call store.findAll(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.7.0"
  - text: "Attempted to call store.query(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.7.0"
  - text: "Attempted to call store.queryRecord(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.7.0"
  - text: "Attempted to call store.getReference(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.7.0"
  - text: "Attempted to call store.saveRecord(), but the store instance has already been destroyed."
    package: "ember-data"
    versions: ">=5.7.0"
  - text: "A Promise did not resolve by the time the store was destroyed. This will error in a future release."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:rsvp-unresolved-async`."
  - text: "A Promise while saving ${modelName} did not resolve by the time your model was destroyed. This will error in a future release."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:rsvp-unresolved-async`."
  - text: "A Promise for fetching ${relationshipType} did not resolve by the time your model was destroyed. This will error in a future release."
    package: "ember-data"
    versions: ">=4.5.0 <5.0.0"
    note: "A deprecation warning, with the id `ember-data:rsvp-unresolved-async`."
  - text: "Async Leak Detected: Expected the store to not be destroyed"
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "Cannot create a new record instance while the store is being destroyed"
    package: "ember-data"
    versions: ">=4.8.8 <4.9.0 || >=4.11.3"
  - text: "A record in a disconnected state cannot utilize the store. This typically means the record has been destroyed, most commonly by unloading it."
    package: "ember-data"
    versions: ">=4.5.0"
  - text: "Memory Leak Detected"
    package: "ember-data"
    versions: ">=4.8.8 <4.9.0 || >=4.11.3"
  - text: "Memory Leak Detected, likely the test or app instance previous to this was not torn down properly"
    package: "ember-data"
    versions: ">=4.8.8 <4.9.0 || >=4.11.3"
  - text: "Memory Leak Detected During Teardown"
    package: "ember-data"
    versions: ">=4.8.8 <4.9.0 || >=4.11.3"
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
    when: "Async code uses the store after an `await`"
    steps: |
      After every `await`, check that the object still exists before you use a service, the owner or anything else from the container:

      ```js
      import { isDestroying } from "@ember/destroyable";

      const user = await fetchUser();
      if (isDestroying(this)) return;
      this.store.pushPayload(user);
      ```

      `isDestroying` stays `true` after the object is destroyed, so one check is enough. An `ember-concurrency` task stops by itself, and needs no check.
  - kind: change-code
    when: "The message is about a record in a disconnected state"
    steps: |
      Do not use a record after `unloadRecord()`.
reproductions:
  - title: "With ember-source 5.12.0"
    packages:
      ember-source: "5.12.0"
      ember-data: "5.3.13"
    project: |
      npx ember-cli@5.12.0 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=5.12.0 devDependencies.ember-data=5.3.13
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          async model() {
            this.store.destroy();
            await Promise.resolve();
            await new Promise((resolve) => setTimeout(resolve, 50));

            return this.store.createRecord('user');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
  - title: "With ember-source 4.12.4"
    packages:
      ember-source: "4.12.4"
      ember-data: "4.11.3"
    project: |
      npx ember-cli@4.12.3 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=4.12.4 devDependencies.ember-data=4.11.3
      npm install --legacy-peer-deps
    files:
      app/models/user.js: |
        import Model, { attr } from '@ember-data/model';

        export default class UserModel extends Model {
          @attr name;
        }
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { inject as service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service store;

          async model() {
            this.store.destroy();
            await new Promise((resolve) => setTimeout(resolve, 50));

            return this.store.findRecord('user', '1');
          }
        }
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - set-on-destroyed-object
  - application-already-destroyed
links:
  - title: "Deprecation guide: ember-data-rsvp-unresolved-async"
    url: https://deprecations.emberjs.com/id/ember-data-rsvp-unresolved-async
---

A test ended while a request was still running. Its answer came back to a store that no longer exists.
