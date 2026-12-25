import Component from "@glimmer/component";
import { cached, tracked } from "@glimmer/tracking";
import { on } from "@ember/modifier";
import { LinkTo } from "@ember/routing";
import { service } from "@ember/service";
import { waitForPromise } from "@ember/test-waiters";
import { modifier } from "ember-modifier";

import { ConflictReport } from "#components/conflict-report.gts";
import { ErrorText } from "#components/error-text.gts";
import { InlineCode } from "#components/inline-code.gts";
import { fixLabel, fixLabels } from "#utils/labels.ts";
import {
  canHave,
  canPrint,
  findConflicts,
  projectFromBlueprint,
  projectFromPackageJson,
} from "#utils/project.ts";
import { createSearch } from "#utils/search.ts";

import type { Blueprint, Blueprints, ErrorSummary, FixKind } from "#app/types.ts";
import type ProjectService from "#services/project.ts";
import type { Project } from "#utils/project.ts";

/** A longer search, such as a pasted log, does not go in the URL. */
const MAX_SHARED_QUERY = 500;

interface Signature {
  Args: { errors: ErrorSummary[]; blueprints: Blueprints };
}

/** The blueprints that most apps start from come first. The others follow in the order of the data. */
const kinds: Record<string, string> = {
  "@ember/app-blueprint": "Vite",
  "@ember-tooling/classic-build-app-blueprint": "Classic",
  "ember-cli": "Classic",
};

function idOf({ blueprint, version }: Blueprint) {
  return `${blueprint}@${version}`;
}

export class ErrorSearch extends Component<Signature> {
  @tracked query = "";
  @tracked package = "";
  @tracked fix = "";
  @tracked blueprint = "";
  @tracked uploadProblem = "";

  @service("project") declare projects: ProjectService;

  search = createSearch(this.args.errors);

  packages = [
    ...new Set(
      this.args.errors.flatMap((error) => error.messages.map(({ package: name }) => name)),
    ),
  ].sort();

  fixes = (Object.keys(fixLabels) as FixKind[]).filter((kind) =>
    this.args.errors.some((error) => error.fixes.includes(kind)),
  );

  /** Newest first, in a group for each package that blueprints come from. */
  blueprintGroups = [
    ...new Set([
      ...Object.keys(kinds),
      ...this.args.blueprints.blueprints.map(({ blueprint }) => blueprint),
    ]),
  ]
    .map((name) => ({
      label: kinds[name] ? `${kinds[name]}: ${name}` : name,
      blueprints: this.args.blueprints.blueprints
        .filter(({ blueprint }) => blueprint === name)
        .reverse(),
    }))
    .filter((group) => group.blueprints.length > 0);

  @cached
  get project() {
    const blueprint = this.args.blueprints.blueprints.find((item) => idOf(item) === this.blueprint);

    return blueprint
      ? projectFromBlueprint(blueprint, this.args.blueprints)
      : this.projects.uploaded;
  }

  @cached
  get conflicts() {
    const { uploaded } = this.projects;

    return uploaded ? findConflicts(uploaded, this.args.errors) : [];
  }

  find(project: Project | undefined) {
    return this.search(
      this.query,
      (message) =>
        (!this.package || message.package === this.package) &&
        (!project || canPrint(project, message)),
    ).filter(
      ({ error }) =>
        (!this.fix || error.fixes.some((kind) => kind === this.fix)) &&
        (!project || canHave(project, error)),
    );
  }

  @cached
  get results() {
    return this.find(this.project);
  }

  /** The best match of a search, when the project hides it. It must not disappear silently. */
  @cached
  get hidden() {
    if (!this.project || !this.query.trim()) return;

    const [best] = this.find(undefined);

    return this.results.some(({ error }) => error === best?.error) ? undefined : best?.error;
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
    this.blueprint = params.get("blueprint") ?? "";
  });

  writeUrl = () => {
    const url = new URL(window.location.href);
    const query = this.query.trim();
    const params = {
      q: query.length <= MAX_SHARED_QUERY ? query : "",
      package: this.package,
      fix: this.fix,
      blueprint: this.blueprint,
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

  setBlueprint = (event: Event) => {
    this.blueprint = (event.target as HTMLSelectElement).value;
    this.projects.uploaded = undefined;
    this.uploadProblem = "";
    this.writeUrl();
  };

  upload = async (event: Event) => {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];

    if (!file) return;

    try {
      // Tests wait for the file too, because Ember does not know about this promise.
      const text = await waitForPromise(file.text());

      this.projects.uploaded = projectFromPackageJson(text);
      this.uploadProblem = "";
      this.blueprint = "";
      this.writeUrl();
    } catch (error) {
      this.uploadProblem = (error as Error).message;
    }

    // Without this, the browser reports no change when the same file is chosen again.
    input.value = "";
  };

  removeUpload = () => {
    this.projects.uploaded = undefined;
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

        <label>
          <span class="label">Started from</span>
          <select {{on "change" this.setBlueprint}}>
            <option value="" selected={{eq this.blueprint ""}}>Any blueprint</option>
            {{#each this.blueprintGroups as |group|}}
              <optgroup label={{group.label}}>
                {{#each group.blueprints as |item|}}
                  <option
                    value={{idOf item}}
                    selected={{eq this.blueprint (idOf item)}}
                  >{{item.blueprint}} {{item.version}}</option>
                {{/each}}
              </optgroup>
            {{/each}}
          </select>
        </label>

        <label class="upload">
          <input type="file" accept=".json,application/json" {{on "change" this.upload}} />
          <span class="button">Use my package.json</span>
        </label>
      </div>

      <p class="hint">Your package.json stays in your browser. It shows which versions do not work
        together.</p>

      {{#if this.uploadProblem}}
        <p class="problem" role="alert">{{this.uploadProblem}}</p>
      {{/if}}

      {{#if this.projects.uploaded}}
        <ConflictReport @conflicts={{this.conflicts}} />
      {{/if}}

      <div class="summary">
        <p role="status">
          {{this.count}}
          {{#if this.project}}
            that can affect
            {{unless this.projects.uploaded "projects made with"}}
            <strong>{{this.project.name}}</strong>.
            {{#if this.hidden}}
              The best match for this text,
              <LinkTo @route="error" @model={{this.hidden.slug}}><InlineCode
                  @text={{this.hidden.title}}
                /></LinkTo>, should not happen with these versions.
            {{/if}}
          {{/if}}
        </p>
        {{#if this.projects.uploaded}}
          <button type="button" class="button" {{on "click" this.removeUpload}}>Remove package.json</button>
        {{/if}}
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

      select {
        max-width: 11.5rem;
      }

      .button {
        display: inline-block;
        padding: 0.45rem 0.75rem;
        border: 1px solid var(--line);
        border-radius: 6px;
        background: var(--surface);
        color: inherit;
        font: inherit;
        cursor: pointer;
      }

      .button:hover {
        border-color: currentColor;
      }

      /* The input stays in the page for the keyboard and for screen readers. */
      .upload input {
        position: absolute;
        width: 1px;
        height: 1px;
        opacity: 0;
      }

      .upload input:focus-visible + .button {
        outline: 3px solid var(--accent);
        outline-offset: 2px;
      }

      .hint {
        margin: 0.5rem 0 0;
        color: var(--muted);
        font-size: 0.875rem;
      }

      .problem {
        margin: 1rem 0 0;
        color: var(--error-text);
      }

      .summary {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: 0.5rem 1rem;
        margin-top: 1.25rem;
        color: var(--muted);
      }

      .summary p {
        margin: 0;
      }

      .results {
        margin: 0.75rem 0 0;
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
