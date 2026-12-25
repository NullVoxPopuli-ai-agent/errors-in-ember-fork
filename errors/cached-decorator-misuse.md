---
title: "`@cached` is used in a way that it does not support"
stage: runtime
messages:
  - text: "You attempted to use @cached(), which is not necessary nor supported. Remove the parentheses and you will be good to go!"
    package: "ember-source"
    versions: ">=4.1.0"
  - text: "You attempted to use @cached on with arguments ( @cached(${map}), which is not supported. Dependencies are automatically tracked, so you can just use `@cached`"
    package: "ember-source"
    versions: ">=4.1.0"
  - text: "You attempted to use @cached on with an argument ( @cached(${map}), which is not supported. Dependencies are automatically tracked, so you can just use `@cached`"
    package: "ember-source"
    versions: ">=4.1.0"
  - text: "The @cached decorator must be applied to getters. '${key}' is not a getter."
    package: "ember-source"
    versions: ">=4.1.0"
  - text: "unsupported use of @cached on ${kind} ${name}"
    package: "ember-source"
    versions: ">=7.5.0"
fixes:
  - kind: change-code
    steps: |
      Write `@cached` without parentheses, on a getter.

      ```js
      import { cached } from "@glimmer/tracking";

      class Report {
        @cached
        get total() {
          return this.rows.reduce((sum, row) => sum + row.price, 0);
        }
      }
      ```
  - kind: install-polyfill
    when: "You are on ember-source 4.0 or older"
    package: "ember-cached-decorator-polyfill"
    url: "https://github.com/ember-polyfills/ember-cached-decorator-polyfill"
    steps: |
      `cached` is built in from 4.1 on.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/templates/application.gjs: |
        import { cached } from "@glimmer/tracking";

        export class Cart {
          @cached()
          get total() {
            return 0;
          }
        }

        <template><p>Loaded</p></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

`@cached` keeps the result of a getter until the tracked state that it read changes. Nothing else can be cached this way.
