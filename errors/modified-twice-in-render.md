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
reproductions:
  - packages:
      ember-source: "2.18.2"
    project: |
      npx ember-cli@3.0.4 new my-app --skip-git --skip-npm
      cd my-app
      npm pkg set devDependencies.ember-source=2.18.2
      npm install --legacy-peer-deps
    files:
      app/templates/application.hbs: |
        {{person.name}}
        {{panel-child person=person}}
      app/components/panel-child.js: |
        import Component from '@ember/component';

        export default Component.extend({
          didReceiveAttrs() {
            this._super(...arguments);
            this.get('person').set('name', 'Grace');
          },
        });
      app/controllers/application.js: |
        import Controller from '@ember/controller';
        import EmberObject from '@ember/object';

        export default Controller.extend({
          init() {
            this._super(...arguments);
            this.set('person', EmberObject.create({ name: 'Ada' }));
          },
        });
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - update-after-use-in-same-computation
---

The template already showed the first value when the second one was set. In newer versions the same mistake has another text, which the related entry covers.
