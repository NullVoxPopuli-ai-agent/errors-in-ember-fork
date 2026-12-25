---
title: "A property changed twice in one render (ember-source 3.12 and older)"
stage: runtime
messages:
  - text: 'You modified "${label}" twice on ${object} in a single render. It was rendered in ${lastRenderedIn} and modified in ${currentlyIn}. This was unreliable and slow in Ember 1.x and will be removed in Ember 3.0.'
    package: "ember-source"
    versions: ">=2.13.0 <3.0.0"
    note: "A deprecation warning, with the id `ember-views.render-double-modify`."
  - text: 'You modified "${label}" twice on ${object} in a single render. It was rendered in ${lastRenderedIn} and modified in ${currentlyIn}. This was unreliable and slow in Ember 1.x and is no longer supported. See https://github.com/emberjs/ember.js/issues/13948 for more details.'
    package: "ember-source"
    versions: ">=2.13.0 <3.14.0"
    note: "An assertion, in development builds only. The console shows `Assertion Failed: ` before it."
fixes:
  - kind: change-code
    steps: |
      Compute the value in one place, before the page renders. A getter or a computed property does that.
related:
  - update-after-use-in-same-computation
---

The template already showed the first value when the second one was set. In newer versions the same mistake has another text, which the related entry covers.
