export type Stage = "install" | "build" | "types" | "lint" | "boot" | "runtime" | "test";

export type FixKind =
  | "migrate-off-addon"
  | "upgrade-addon"
  | "pin-dependency"
  | "install-polyfill"
  | "realign-dependencies"
  | "change-config"
  | "change-code";

/** One exact wording of an error, and the versions of the package that print it. */
export interface Message {
  /** `${name}` marks a part that differs each time. */
  text: string;
  package: string;
  versions?: string | undefined;
  source?: string | undefined;
  note?: string | undefined;
}

export interface Fix {
  kind: FixKind;
  when?: string | undefined;
  package?: string | undefined;
  version?: string | undefined;
  packages?: Record<string, string> | undefined;
  parent?: string | undefined;
  replacement?: string | undefined;
  url?: string | undefined;
  /** HTML, rendered from Markdown. */
  steps?: string | undefined;
}

/** A release that does not exist yet, and the pull requests that work on it. */
export interface Awaited {
  release: string;
  /** The day that someone last looked at the pull requests, as YYYY-MM-DD. */
  checked: string;
  /** HTML, rendered from Markdown. */
  note?: string | undefined;
  pulls: Link[];
}

/** How someone made the error happen, from an empty folder. */
export interface Reproduction {
  title?: string | undefined;
  /** The exact versions that it was done with. */
  packages: Record<string, string>;
  /** Shell commands that make the project, from an empty folder. */
  project: string;
  /** The files to write into the project, by path. */
  files: { path: string; content: string }[];
  /** Shell commands that lead to the error, inside the project. */
  run: string;
  /** What to do or look at after `run`. HTML, rendered from Markdown. */
  result?: string | undefined;
}

/** The dependencies that an app needs to have the error. */
export interface Affected {
  /** Semver ranges. The app has every one of these packages. */
  packages: Record<string, string>;
  /** The app has none of these packages. */
  without: string[];
}

/** Versions that cause the error when an app has them together. */
export interface Conflict extends Affected {
  note?: string | undefined;
}

export interface Link {
  title: string;
  url: string;
}

export interface ErrorEntry {
  slug: string;
  title: string;
  stage: Stage;
  messages: Message[];
  fixes: Fix[];
  /** Any one item is enough. Empty when the messages alone tell which apps have the error. */
  affects: Affected[];
  conflicts: Conflict[];
  awaiting: Awaited[];
  reproductions: Reproduction[];
  related: string[];
  links: Link[];
  /** HTML, rendered from Markdown. */
  body: string;
}

/** What the search page needs to know about an entry. */
export interface ErrorSummary {
  slug: string;
  title: string;
  stage: Stage;
  messages: Pick<Message, "text" | "package" | "versions">[];
  fixes: FixKind[];
  affects: Affected[];
  conflicts: Conflict[];
}

/** What a new app depends on. */
export interface Blueprint {
  /** The npm package that the blueprint comes from. */
  blueprint: string;
  version: string;
  /** Ranges in the package.json of the new app. */
  direct: Record<string, string>;
  /** Versions of the dependencies of those dependencies, as a lockfile had them. */
  indirect: Record<string, string[]>;
}

export interface Blueprints {
  /** Every package whose versions were looked up in each blueprint. */
  lookedUp: string[];
  /** Oldest first. */
  blueprints: Blueprint[];
}
