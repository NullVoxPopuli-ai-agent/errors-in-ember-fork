import { LinkTo } from "@ember/routing";

import { InlineCode } from "#components/inline-code.gts";

import type { FoundConflict } from "#utils/project.ts";
import type { TOC } from "@ember/component/template-only";

/** The versions of a package.json that do not work together. */
export const ConflictReport = <template>
  <section class="report" aria-labelledby="conflicts">
    <h2 id="conflicts">Versions that may not work together</h2>

    {{#if @conflicts.length}}
      <ul>
        {{#each @conflicts as |found|}}
          <li>
            <p class="versions">
              {{#each found.versions as |item|}}
                <code>{{item.name}} {{item.version}}</code>
              {{/each}}
              {{#if found.conflict.without.length}}
                <span>without</span>
                {{#each found.conflict.without as |name|}}
                  <code>{{name}}</code>
                {{/each}}
              {{/if}}
            </p>
            <p>
              <strong>{{if found.certain "Incompatible:" "May be incompatible:"}}</strong>
              <LinkTo @route="error" @model={{found.error.slug}}><InlineCode
                  @text={{found.error.title}}
                /></LinkTo>
            </p>
            {{#if found.conflict.note}}
              <p class="note"><InlineCode @text={{found.conflict.note}} /></p>
            {{/if}}
          </li>
        {{/each}}
      </ul>
    {{else}}
      <p>None of the conflicts known here. Versions that nobody tested together can still fail.</p>
    {{/if}}
  </section>

  <style scoped>
    .report {
      margin-top: 1.5rem;
      padding: 1rem 1.25rem;
      border: 1px solid var(--line);
      border-radius: 8px;
    }

    h2 {
      margin: 0;
      font-size: 1.125rem;
    }

    p {
      margin: 0.35rem 0 0;
    }

    ul {
      margin: 0;
      padding: 0;
      list-style: none;
    }

    li {
      padding: 0.75rem 0;
    }

    li + li {
      border-top: 1px solid var(--line);
    }

    .versions {
      display: flex;
      flex-wrap: wrap;
      gap: 0.35rem;
    }

    .versions code {
      padding: 0.1em 0.4em;
      border-radius: 4px;
      background: var(--error-surface);
      color: var(--error-text);
    }

    .note {
      color: var(--muted);
    }
  </style>
</template> satisfies TOC<{ Args: { conflicts: FoundConflict[] } }>;
