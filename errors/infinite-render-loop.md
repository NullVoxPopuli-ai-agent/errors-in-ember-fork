---
title: "Rendering never settles"
stage: runtime
messages:
  - text: "infinite rendering invalidation detected"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "Maximum call stack size exceeded"
    package: "ember-source"
    versions: ">=3.28.0"
    note: "The text of the browser. Newer versions often fail this way before Ember counts to its limit."
fixes:
  - kind: change-code
    steps: |
      Look for code that sets state while the page renders: `didRender`, `didReceiveAttrs`, a modifier, or an observer. Compute the value in a getter instead.

      If a modifier measures the element and stores the size, only store it when it changed.

      ```js
      if (this.width !== width) this.width = width;
      ```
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
        {{panel-child}}
      app/components/panel-child.js: |
        import Component from '@ember/component';

        export default Component.extend({
          count: 0,

          didRender() {
            this._super(...arguments);
            this.set('count', this.get('count') + 1);
          },
        });
      app/templates/components/panel-child.hbs: |
        {{count}}
    run: npx ember serve
    result: Open the page, and look at the browser console.
related:
  - update-after-use-in-same-computation
---

Each render changed something that needed another render. Ember stops after a number of tries, so that the tab does not hang. In a loop that starts in `didRender`, Chrome reported a full call stack instead on ember-source 3.28, 4.12 and 7.5.
