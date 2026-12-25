---
title: "Tests don't wait, because there are two copies of `@ember/test-waiters`"
stage: test
messages:
  - text: "Could not find module `@ember/test-waiters` imported from `@ember/test-helpers/settled`"
    package: loader.js
    note: "In a classic app with version 3 in the app and version 4 in an addon. No test runs. The timing problem itself has no message: tests just fail or pass by chance. Reproduced with 3.1.0 and 4.1.2, on ember-source 5.12."
fixes:
  - kind: pin-dependency
    package: "@ember/test-waiters"
    version: "^4.1.2"
    steps: |
      Run `pnpm why @ember/test-waiters` to see the copies. After the override, it must list one version.

      This needs `@ember/test-helpers` 3 or newer. Version 2 can't load version 4 of this package, and the build says that `@ember/test-helpers` needs to depend on `ember-auto-import`. Pin `3.1.0` in that case.

      Two versions of 4.x are enough to cause the problem. Reproduced with 4.1.0 and 4.1.2.

      If your addons only have versions 2 and 3, pin `3.1.0`.
related:
  - test-waiters-too-old-for-embroider
  - v2-addon-needs-auto-import
---

## What you see

- A test passes alone, and fails when it runs after another test.
- An assertion reads the page too early, for example `loading` and not `done`, after `await click(...)` or `await settled()`.
- The result changes with the order of the tests or with an addon upgrade.

## Why

`settled()` looks for pending waiters in one global list, which all copies share. The list has one place for each waiter **name**. `waitForPromise` uses the name `@ember/test-waiters:promise-waiter` in every copy, and `waitFor` does too when it wraps an async function.

1. The app waits for a promise. Its copy takes the place in the list, and `settled()` waits.
2. An addon with another copy waits for a promise for the first time. Its waiter replaces the one of the app.
3. The app waits again. Its copy believes that it is still in the list, so it does not register again. `settled()` returns at once.

From step 2 on, the first copy is ignored until the page reloads. When both copies wait at the same time, `settled()` returns as soon as the second one is done.

Waiters from `buildWaiter` with a name of their own are not affected.

## Check it

```js
import { getSettledState } from "@ember/test-helpers";

let promise = waitForPromise(somethingSlow());
console.log(getSettledState().hasPendingWaiters); // false here means that another copy took the place
```
