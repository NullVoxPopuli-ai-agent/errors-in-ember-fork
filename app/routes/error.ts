import Route from "@ember/routing/route";
import { service } from "@ember/service";

import type { ErrorEntry } from "#app/types.ts";
import type RouterService from "@ember/routing/router-service";

const entries = import.meta.glob<ErrorEntry>("../../errors/*.md", { import: "default" });

export default class ErrorRoute extends Route {
  @service declare router: RouterService;

  async model({ slug }: { slug: string }) {
    const load = entries[`../../errors/${slug}.md`];

    if (!load) return void this.router.replaceWith("not-found", `errors/${slug}`);

    return load();
  }
}
