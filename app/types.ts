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
  messages: Pick<Message, "text" | "package">[];
  fixes: FixKind[];
}
