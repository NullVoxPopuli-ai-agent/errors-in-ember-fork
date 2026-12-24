import EmbroiderRouter from "@embroider/router";

import config from "#config";

export default class Router extends EmbroiderRouter {
  location = config.locationType;
  rootURL = config.rootURL;
}

Router.map(function () {
  this.route("error", { path: "/errors/:slug" });
  this.route("not-found", { path: "/*path" });
});
