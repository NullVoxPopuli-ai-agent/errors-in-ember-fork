---
title: "A link is missing the id for a dynamic segment"
stage: runtime
messages:
  - text: "You didn't provide enough string/numeric parameters to satisfy all of the dynamic segments for route ${name}"
    package: "ember-source"
    versions: ">=2.11.0 <3.8.3 || >=3.9.0 <3.11.1"
  - text: "You didn't provide enough string/numeric parameters to satisfy all of the dynamic segments for route ${name}. Missing params: ${missingParams}"
    package: "ember-source"
    versions: ">=3.8.3 <3.9.0 || >=3.11.1"
  - text: "More context objects were passed than there are dynamic segments for the route: ${targetRouteName}"
    package: "ember-source"
    versions: ">=2.11.0"
  - text: "You must provide param `${key}` to `generate`."
    package: "ember-source"
    versions: ">=2.11.0"
fixes:
  - kind: change-code
    steps: |
      Pass one model or id for each `:segment` of the route.

      ```hbs
      <LinkTo @route="posts.edit" @model={{@post.id}}>Edit</LinkTo>
      <LinkTo @route="posts.comment" @models={{array @post.id @comment.id}}>Open</LinkTo>
      ```

      If the number looks right, one of the values is `null` or `undefined`, for example the id of a record that is not saved yet.
reproductions:
  - packages:
      ember-source: "7.5.0"
    project: |
      pnpm dlx ember.nvp@3.4.1 --name repro --path ./repro --type app --confirm yes --write yes
      cd repro
      pnpm install
      pnpm add ember-source@7.5.0
    files:
      app/router.js: |
        import EmberRouter from "@embroider/router";
        import config from "#config";

        export default class Router extends EmberRouter {
          location = config.locationType;
          rootURL = config.rootURL;
        }

        Router.map(function () {
          this.route("post", { path: "/posts/:post_id" });
        });
      app/templates/application.gjs: |
        import { LinkTo } from "@ember/routing";

        <template><LinkTo @route="post">Post</LinkTo></template>
    run: pnpm dev
    result: Open the page, and look at the browser console.
---

The route's path has a segment such as `:post_id`. Ember can't build a URL without a value for it.
