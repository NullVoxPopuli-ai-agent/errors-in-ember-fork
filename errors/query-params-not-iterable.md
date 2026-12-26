---
title: "A controller has `queryParams` that is not an array"
stage: runtime
messages:
  - text: "queryParams is not iterable"
    package: "ember-source"
fixes:
  - kind: change-code
    steps: |
      Write an array on the controller. Only the route has an object:

      ```js
      // app/controllers/articles.js
      export default class ArticlesController extends Controller {
        queryParams = ["sort"];
        sort = "name";
      }

      // app/routes/articles.js
      export default class ArticlesRoute extends Route {
        queryParams = { sort: { refreshModel: true } };
      }
      ```

      To give a parameter another name in the URL, put the object in the array: `queryParams = [{ sort: "order" }]`.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember-cli@7.5.0 new my-app --pnpm --skip-git
      cd my-app
      pnpm add -D ember-source@7.5.0 
    files:
      app/controllers/application.js: |
        import Controller from "@ember/controller";

        export default class ApplicationController extends Controller {
          queryParams = { sort: "sort" };
          sort = "name";
        }
    run: pnpm vite
    result: Open the page, and look at the browser console.
related:
  - query-param-mapping-conflict
---

A minified build shows another name, such as `e is not iterable`. A codemod that turns classic objects into classes can also move the object of a route to a controller.
