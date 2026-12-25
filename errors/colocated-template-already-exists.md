---
title: "Templates next to components need newer packages"
stage: build
messages:
  - text: "EEXIST: file already exists, symlink '${source}' -> '${target}'"
    package: ember-cli-babel
    versions: "<7.11.0"
    note: "`Build Error (TemplateCompiler)`. The path is a component with both a `.js` and a `.hbs` file in `app/components`."
  - text: "EEXIST: file already exists, symlink '${source}' -> '${target}'"
    package: ember-cli-htmlbars
    versions: "<4.0.0"
    note: "`Build Error (broccoli-persistent-filter:TemplateCompiler)`."
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli": ">=3.12.0"
      "ember-source": ">=3.13.0"
      "ember-cli-babel": "^7.26.11"
      "ember-cli-htmlbars": "^6.3.0"
    steps: |
      Upgrade the one that is too old. All of them have to support templates beside the component.
  - kind: change-code
    when: You can't upgrade
    steps: |
      Move the template back to the old place, such as `app/templates/components/counter-box.hbs`.
reproductions:
  - title: Old `ember-cli-babel`
    packages:
      ember-cli-babel: "7.10.0"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-cli-babel@7.10.0 ember-source@3.28.12
    files:
      app/components/counter-box.hbs: |
        <b>{{this.count}}</b>
      app/components/counter-box.js: |
        import Component from '@glimmer/component';

        export default class CounterBox extends Component {
          count = 1;
        }
    run: npx ember build
  - title: Old `ember-cli-htmlbars`
    packages:
      ember-cli-htmlbars: "3.1.0"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-cli-htmlbars@3.1.0 ember-source@3.28.12
    files:
      app/components/counter-box.hbs: |
        <b>{{this.count}}</b>
      app/components/counter-box.js: |
        import Component from '@glimmer/component';

        export default class CounterBox extends Component {
          count = 1;
        }
    run: npx ember build
related:
  - component-template-set-twice
links:
  - title: "Forum: Ember Octane generate component -gc errors"
    url: https://discuss.emberjs.com/t/17702
---

A template can live beside its component since Ember 3.13. `ember-cli-htmlbars` 4 joins the two files into one, but only when `ember-cli-babel` is 7.11 or newer.

Without that step, the old template compiler turns `counter-box.hbs` into `counter-box.js`. That file already exists.
