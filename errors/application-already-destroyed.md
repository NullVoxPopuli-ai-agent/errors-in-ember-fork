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
    steps: |
      Create a new application for each test. `setupApplicationTest` does this for you. If you call `Application.create()` or `destroy()` yourself, do not share the result between tests.
---

Most often a test destroyed the app and a later test, or an unfinished request, still held on to it.
