import { tracked } from "@glimmer/tracking";
import Service from "@ember/service";

import type { Project } from "#utils/project.ts";

/** The package.json that someone chose. It stays while they go from page to page. */
export default class ProjectService extends Service {
  @tracked uploaded: Project | undefined;
}
