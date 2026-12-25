import Component from "@glimmer/component";
import { cached, tracked } from "@glimmer/tracking";
import { on } from "@ember/modifier";
import { LinkTo } from "@ember/routing";
import { modifier } from "ember-modifier";

import { ErrorText } from "#components/error-text.gts";
import { InlineCode } from "#components/inline-code.gts";
import { fixLabel, fixLabels } from "#utils/labels.ts";
import { createSearch } from "#utils/search.ts";

import type { ErrorSummary, FixKind } from "#app/types.ts";

/** A longer search, such as a pasted log, does not go in the URL. */
const MAX_SHARED_QUERY = 500;

interface Signature {
  Args: { errors: ErrorSummary[] };
}

export class ErrorSearch extends Component<Signature> {
  @tracked query = "";
  @tracked package = "";
  @tracked fix = "";

  search = createSearch(this.args.errors);

  packages = [
    ...new Set(
      this.args.errors.flatMap((error) => error.messages.map(({ package: name }) => name)),
    ),
  ].sort();

  fixes = (Object.keys(fixLabels) as FixKind[]).filter((kind) =>
    this.args.errors.some((error) => error.fixes.includes(kind)),
  );

  @cached
  get results() {
    return this.search(this.query).filter(
      ({ error }) =>
        (!this.package || error.messages.some((message) => message.package === this.package)) &&
        (!this.fix || error.fixes.some((kind) => kind === this.fix)),
    );
  }

  get count() {
    const { length } = this.results;

    return length === 1 ? "1 error" : `${length} errors`;
  }

  /**
   * The page is rendered to HTML without a search, so the search in the URL
   * applies only after the browser took over that HTML.
   */
  readUrl = modifier(() => {
    const params = new URLSearchParams(window.location.search);

    this.query = params.get("q") ?? "";
    this.package = params.get("package") ?? "";
    this.fix = params.get("fix") ?? "";
  });

  writeUrl = () => {
    const url = new URL(window.location.href);
    const query = this.query.trim();
    const params = {
      q: query.length <= MAX_SHARED_QUERY ? query : "",
      package: this.package,
      fix: this.fix,
    };

    for (const [name, value] of Object.entries(params)) {
      if (value) url.searchParams.set(name, value);
      else url.searchParams.delete(name);
    }

    window.history.replaceState(window.history.state, "", url);
  };

  setQuery = (event: Event) => {
    this.query = (event.target as HTMLTextAreaElement).value;
  };

  setPackage = (event: Event) => {
    this.package = (event.target as HTMLSelectElement).value;
    this.writeUrl();
  };

  setFix = (event: Event) => {
    this.fix = (event.target as HTMLSelectElement).value;
    this.writeUrl();
  };

  <template>
    <search {{this.readUrl}}>
      <label class="query">
        <span class="label">Error text</span>
        <textarea
          rows="3"
          spellcheck="false"
          autocapitalize="off"
          placeholder="Paste an error message, a stack trace or a build log"
          value={{this.query}}
          {{on "input" this.setQuery}}
          {{on "change" this.writeUrl}}
        ></textarea>
      </label>

      <div class="filters">
        <label>
          <span class="label">Printed by</span>
          <select {{on "change" this.setPackage}}>
            <option value="" selected={{eq this.package ""}}>Any package</option>
            {{#each this.packages as |name|}}
              <option value={{name}} selected={{eq this.package name}}>{{name}}</option>
            {{/each}}
          </select>
        </label>

        <label>
          <span class="label">Fixed by</span>
          <select {{on "change" this.setFix}}>
            <option value="" selected={{eq this.fix ""}}>Any fix</option>
            {{#each this.fixes as |kind|}}
              <option value={{kind}} selected={{eq this.fix kind}}>{{fixLabel kind}}</option>
            {{/each}}
          </select>
        </label>

        <p class="count" role="status">{{this.count}}</p>
      </div>
    </search>

    <ul class="results">
      {{#each this.results key="error.slug" as |result|}}
        <li>
          <LinkTo @route="error" @model={{result.error.slug}} class="result">
            <span class="title"><InlineCode @text={{result.error.title}} /></span>
            <code class="text"><ErrorText @text={{result.message.text}} /></code>
            <span class="package">{{result.message.package}}</span>
          </LinkTo>
        </li>
      {{else}}
        <li class="empty">
          No error here matches that. Try only the first line, without file paths, or
          <a href="https://github.com/NullVoxPopuli/errors-in-ember/issues/new">report the error</a>
          so that it can be added.
        </li>
      {{/each}}
    </ul>

    <style scoped>
      .label {
        display: block;
        margin-bottom: 0.35rem;
        font-size: 0.875rem;
        font-weight: 600;
      }

      textarea {
        min-height: 6.5rem;
        display: block;
        box-sizing: border-box;
        width: 100%;
        max-height: 40vh;
        padding: 0.85rem 1rem;
        border: 2px solid var(--text);
        border-radius: 8px;
        background: var(--surface);
        color: inherit;
        font-family: var(--mono);
        font-size: 1rem;
        line-height: 1.5;
        resize: vertical;
        field-sizing: content;
      }

      textarea::placeholder {
        color: var(--muted);
        opacity: 1;
      }

      .filters {
        display: flex;
        flex-wrap: wrap;
        align-items: end;
        gap: 1rem;
        margin-top: 1rem;
      }

      select {
        padding: 0.45rem 0.6rem;
        border: 1px solid var(--line);
        border-radius: 6px;
        background: var(--surface);
        color: inherit;
        font: inherit;
      }

      .count {
        margin: 0 0 0.45rem auto;
        color: var(--muted);
      }

      .results {
        margin: 1.5rem 0 0;
        padding: 0;
        border-top: 1px solid var(--line);
        list-style: none;
      }

      .results li {
        border-bottom: 1px solid var(--line);
      }

      .result {
        display: grid;
        grid-template-columns: minmax(0, 1fr) auto;
        gap: 0.35rem 1rem;
        padding: 1rem 0;
        color: inherit;
        text-decoration: none;
      }

      .title {
        font-weight: 600;
      }

      .result:hover .title {
        color: var(--accent);
        text-decoration: underline;
      }

      .package {
        grid-row: 1;
        grid-column: 2;
        color: var(--muted);
        font-size: 0.875rem;
      }

      .text {
        display: -webkit-box;
        grid-column: 1 / -1;
        overflow: hidden;
        color: var(--error-text);
        font-size: 0.875rem;
        line-height: 1.5;
        overflow-wrap: anywhere;
        -webkit-box-orient: vertical;
        -webkit-line-clamp: 2;
      }

      .empty {
        padding: 1.5rem 0;
      }
    </style>
  </template>
}
