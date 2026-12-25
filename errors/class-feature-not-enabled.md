---
title: "`ember-cli-babel` is too old for a newer class syntax"
stage: build
messages:
  - text: "Static class blocks are not enabled. Please add `@babel/plugin-transform-class-static-block` to your configuration."
    package: ember-cli-babel
    versions: "<8.2.0"
    note: "For `static { … }`. Reproduced with ember-cli-babel 7.26.11, 8.0.0 and 8.1.0."
  - text: "Class private methods are not enabled. Please add `@babel/plugin-transform-private-methods` to your configuration."
    package: ember-cli-babel
    versions: "<7.26.9"
    note: "For `#method() { … }`. Reproduced with ember-cli-babel 7.21.0, 7.25.0 and 7.26.8."
fixes:
  - kind: realign-dependencies
    packages:
      "ember-cli-babel": "^8.3.2"
      "ember-auto-import": "^2.13.2"
      "webpack": "^5.114.3"
    steps: |
      Version 8 handles both. For private methods alone, `ember-cli-babel` 7.26.11 is enough, and works with ember-auto-import 1.
  - kind: change-code
    when: You can't upgrade
    steps: |
      Move the code of the `static` block below the class, and make the private method public.
reproductions:
  - title: Static block
    packages:
      ember-cli-babel: "7.26.11"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-cli-babel@7.26.11 ember-source@3.28.12
    files:
      app/utils/box.js: |
        import { tracked } from '@glimmer/tracking';

        export default class Box {
          static names = [];
          static {
            this.names.push('box');
          }

          @tracked count = 0;
        }
    run: npx ember build
  - title: Private method
    packages:
      ember-cli-babel: "7.26.8"
      ember-source: "3.28.12"
    project: |
      npx --yes ember-cli@3.28.6 new my-app --lang en --skip-git
      cd my-app
      npm install --save-dev ember-cli-babel@7.26.8 ember-source@3.28.12
    files:
      app/utils/box.js: |
        import { tracked } from '@glimmer/tracking';

        export default class Box {
          @tracked count = 0;

          #bump() {
            this.count++;
          }

          add() {
            this.#bump();
          }
        }
    run: npx ember build
related:
  - auto-import-too-old-for-ember-cli-babel-8
  - decorators-private-field
---

Babel reads the syntax, but a class with decorators or class fields goes through plugins that `ember-cli-babel` picks. Old versions don't have the plugin for this syntax.

Adding the plugin from the message to the app is not needed. Newer versions of `ember-cli-babel` bring it.
