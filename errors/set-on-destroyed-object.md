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
    when: "It happens in the app"
    steps: |
      Stop the work when the object goes away. An `ember-concurrency` task does that by itself. By hand:

      ```js
      import { isDestroyed, isDestroying } from "@ember/destroyable";

      const user = await fetchUser();
      if (isDestroying(this) || isDestroyed(this)) return;
      this.user = user;
      ```

      For a timer or a listener, use `registerDestructor(this, () => clearInterval(id))`.
  - kind: change-code
    when: "It happens in a test"
    steps: |
      The test ended while something still ran. Await every `click`, `visit` and `render`, and wrap your own async functions in `waitFor` from `@ember/test-waiters`, so that `settled()` knows about them.
---

A component was removed, or a test ended, while a request or a timer was still running. When that finished, it changed an object that no longer exists.
