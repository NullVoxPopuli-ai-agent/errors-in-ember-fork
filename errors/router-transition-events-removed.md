---
title: "`didTransition` and `willTransition` were removed from the router"
stage: runtime
messages:
  - text: 'You attempted to listen to the "didTransition" event which is deprecated. Please inject the router service and listen to the "routeDidChange" event.'
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-router-events`."
  - text: 'You attempted to listen to the "willTransition" event which is deprecated. Please inject the router service and listen to the "routeWillChange" event.'
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-router-events`."
  - text: 'You attempted to override the "didTransition" method which is deprecated. Please inject the router service and listen to the "routeDidChange" event.'
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-router-events`."
  - text: 'You attempted to override the "didTransition" method which has been deprecated. Please inject the router service and listen to the "routeDidChange" event.'
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
  - text: 'You attempted to override the "willTransition" method which is deprecated. Please inject the router service and listen to the "routeWillChange" event.'
    package: "ember-source"
    versions: ">=3.6.0 <4.0.0"
    note: "A deprecation warning, with the id `deprecate-router-events`."
  - text: 'You attempted to override the "willTransition" method which has been deprecated. Please inject the router service and listen to the "routeWillChange" event.'
    package: "ember-source"
    versions: ">=4.0.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Listen to the router service.

      ```js
      @service router;

      constructor() {
        super(...arguments);
        this.router.on("routeDidChange", (transition) => {
          // transition.from and transition.to
        });
      }
      ```

      `routeWillChange` replaces `willTransition`. The `willTransition` action on a route still works.
links:
  - title: "Deprecation guide"
    url: https://deprecations.emberjs.com/id/deprecate-router-events
---

The router service has had public events since ember-source 3.6, and the hooks on the router itself were deprecated at the same time. From 4.0 on, overriding them is an error.
