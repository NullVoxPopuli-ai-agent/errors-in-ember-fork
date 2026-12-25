---
title: "`import { service }` fails on ember-source older than 4.1"
stage: runtime
messages:
  - text: "TypeError: n is not a function"
    package: ember-source
    note: "Reproduced with ember-source 3.28.12. The stack trace has `_applyDecoratedDescriptor`. The message is short because Babel names the decorator `n`, so look at the class that the trace points at."
fixes:
  - kind: change-code
    steps: |
      Import `inject` under the new name:

      ```js
      import { inject as service } from "@ember/service";
      ```
reproductions:
  - packages:
      ember-source: "3.28.12"
      ember-cli: "3.28.6"
    project: |
      pnpm dlx ember-cli@3.28.6 new my-app --skip-npm --skip-git
      cd my-app
      pnpm add --save-dev ember-source@3.28.12 ember-cli@3.28.6
    files:
      app/routes/application.js: |
        import Route from '@ember/routing/route';
        import { service } from '@ember/service';

        export default class ApplicationRoute extends Route {
          @service router;
        }
    run: pnpm start
    result: "Open `http://localhost:4200`, and look at the browser console."
related:
  - importing-inject-from-ember-service
---

`@ember/service` exports `service` since ember-source 4.1. Before that, the import is `undefined`, and `@service` calls it as a decorator. Code from newer documentation often has the new import.
