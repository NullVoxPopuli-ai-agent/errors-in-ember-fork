---
title: "A request to the store or the request manager is not valid"
stage: runtime
messages:
  - text: "Expected RequestManager.request(<request>) to be called with a request, but none was provided."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "Expected next(<request>) to be called with a request, but none was provided."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "The `request` passed to `RequestManager.request(<request>)` should be an object, received `${request}`"
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "The `request` passed to `next(<request>)` should be an object, received `${request}`"
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "The `request` passed to `RequestManager.request(<request>)` was empty (`{}`). Requests need at least one valid key."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "The `request` passed to `next(<request>)` was empty (`{}`). Requests need at least one valid key."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: |-
      Invalid Request passed to `RequestManager.request(<request>)`.

      The following issues were found:

      	${validationErrors}
    package: "ember-data"
    versions: ">=4.12.0"
  - text: |-
      Invalid Request passed to `next(<request>)`.

      The following issues were found:

      	${validationErrors}
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "No handler was able to handle this request."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "Expected handler.request to return a promise, instead received undefined."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "Expected handler.request to return a promise, instead received a synchronous value."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "The Fetch handler expects the request to have a URL, none was provided."
    package: "ember-data"
    versions: ">=5.6.0"
  - text: "No Fetch Implementation Found"
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "Cannot add a Handler to a RequestManager after a request has been made"
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "`RequestManager.useCache(<handler>)` May only be invoked once."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "`RequestManager.useCache(<handler>)` May only be invoked prior to any request having been made."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "`RequestManager.use(<Handler[]>)` expects an array of handlers, but was called with `${newHandlers}`"
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "`RequestManager.use(<Handler[]>)` expected to receive an array of handler objects with request methods, by the handler at index ${index} does not conform."
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "Expected a request passed to `RequestManager.request(<request>)` but received the previous handler's context instead"
    package: "ember-data"
    versions: ">=4.12.0"
  - text: "Expected a request passed to `next(<request>)` but received the previous handler's context instead"
    package: "ember-data"
    versions: ">=4.12.0"
fixes:
  - kind: change-code
    steps: |
      Pass an object with a `url` or an `op`, and add the handlers before the first request.

      ```js
      import RequestManager from "@ember-data/request";
      import Fetch from "@ember-data/request/fetch";

      const manager = new RequestManager().use([AuthHandler, Fetch]);
      await manager.request({ url: "/api/posts", method: "GET" });
      ```

      In a handler, call `next(context.request)`, not `next(context)`, and return its result.
reproductions:
  - title: "The Fetch handler expects the request to have a URL, none was provided."
    packages:
      ember-cli: "7.5.0"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
    files:
      app/templates/application.gjs: |
        import Component from '@glimmer/component';
        import { service } from '@ember/service';

        export default class Application extends Component {
          @service store;

          constructor() {
            super(...arguments);
            this.store.request({});
          }

          <template><p>Loaded</p></template>
        }
    run: pnpm start
    result: Open the page, and look at the browser console.
  - title: "Invalid Request passed to `RequestManager.request(<request>)`. The following issues were…"
    packages:
      ember-cli: "7.5.0"
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
    files:
      app/templates/application.gjs: |
        import Component from '@glimmer/component';
        import { service } from '@ember/service';

        export default class Application extends Component {
          @service store;

          constructor() {
            super(...arguments);
            this.store.request({ url: '/users/1', method: 'FETCH' });
          }

          <template><p>Loaded</p></template>
        }
    run: pnpm start
    result: Open the page, and look at the browser console.
---

Handlers run in order, and each can pass the request on. `Fetch` goes last because it sends it.
