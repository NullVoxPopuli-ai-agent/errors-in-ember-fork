import { LinkTo } from "@ember/routing";
import { trustHTML } from "@ember/template";
import errors from "virtual:errors";

import { CodeBlock } from "#components/code-block.gts";
import { CopyButton } from "#components/copy-button.gts";
import { ErrorText } from "#components/error-text.gts";
import { InlineCode } from "#components/inline-code.gts";
import { commandsFor } from "#utils/commands.ts";
import { fixLabel, stageLabel } from "#utils/labels.ts";

import type { ErrorEntry, Fix, Reproduction } from "#app/types.ts";
import type { TOC } from "@ember/component/template-only";

function titleOf(slug: string) {
  return errors.find((error) => error.slug === slug)?.title ?? slug;
}

function editUrl(slug: string) {
  return `https://github.com/NullVoxPopuli/errors-in-ember/edit/main/errors/${slug}.md`;
}

function fixId(index: number) {
  return `solution-${index + 1}`;
}

/** Several fixes can be of one kind, so what a fix is for tells them apart better. */
function fixSummary(fix: Fix) {
  return (
    fix.when ?? (fix.package ? `${fixLabel(fix.kind)}: \`${fix.package}\`` : fixLabel(fix.kind))
  );
}

function versionsOf({ packages }: Reproduction) {
  return Object.entries(packages)
    .map((entry) => entry.join(" "))
    .join(", ");
}

const Contents = <template>
  <nav aria-labelledby="contents">
    <h2 id="contents">On this page</h2>
    <ul>
      <li><a href="#what-you-see">What you see</a></li>
      <li><a href="#why-it-happens">Why it happens</a></li>
      <li>
        <a href="#solution">Solution</a>
        <ul>
          {{#each @entry.fixes as |fix index|}}
            <li><a href="#{{fixId index}}"><InlineCode @text={{fixSummary fix}} /></a></li>
          {{/each}}
        </ul>
      </li>
      {{#if @entry.awaiting.length}}
        <li><a href="#waiting-for-a-release">Waiting for a release</a></li>
      {{/if}}
      {{#if @entry.reproductions.length}}
        <li><a href="#reproduction-steps">Reproduction steps</a></li>
      {{/if}}
      {{#if @entry.related.length}}
        <li><a href="#related-errors">Related errors</a></li>
      {{/if}}
      {{#if @entry.links.length}}
        <li><a href="#read-more">Read more</a></li>
      {{/if}}
    </ul>
  </nav>

  <style scoped>
    h2 {
      margin: 0 0 0.5rem;
      font-size: 0.875rem;
    }

    ul {
      margin: 0;
      padding: 0;
      font-size: 0.875rem;
      line-height: 1.4;
      list-style: none;
    }

    ul ul {
      padding-left: 0.85rem;
    }

    a {
      display: block;
      padding: 0.25rem 0;
      color: var(--muted);
      text-decoration: none;
    }

    a:hover {
      color: var(--accent);
      text-decoration: underline;
    }
  </style>
</template> satisfies TOC<{ Args: { entry: ErrorEntry } }>;

export const ErrorDetails = <template>
  <div class="layout">
    <article>
      <header>
        <h1><InlineCode @text={{@entry.title}} /></h1>
        <p class="stage">Appears {{stageLabel @entry.stage}}</p>
        <p class="jump"><a href="#solution">Jump to solution</a></p>
      </header>

      <section>
        <h2 id="what-you-see">What you see</h2>
        <ul class="messages">
          {{#each @entry.messages as |message|}}
            <li>
              <pre class="message"><code><ErrorText @text={{message.text}} /></code></pre>
              <div class="origin">
                <span>
                  <strong>{{message.package}}</strong>
                  {{#if message.versions}}
                    <code>{{message.versions}}</code>
                  {{/if}}
                </span>
                {{#if message.source}}
                  <a href={{message.source}}>Source</a>
                {{/if}}
                <CopyButton @text={{message.text}} @label="error text" />
              </div>
              {{#if message.note}}
                <p class="note"><InlineCode @text={{message.note}} /></p>
              {{/if}}
            </li>
          {{/each}}
        </ul>
      </section>

      <section>
        <h2 id="why-it-happens">Why it happens</h2>
        <div class="prose">{{trustHTML @entry.body}}</div>
      </section>

      <section>
        <h2 id="solution">Solution</h2>
        <ol class="fixes">
          {{#each @entry.fixes as |fix index|}}
            <li id={{fixId index}}>
              <h3>
                {{fixLabel fix.kind}}{{#if fix.package}}: <code>{{fix.package}}</code>{{/if}}
              </h3>
              {{#if fix.when}}
                <p class="when"><strong>When:</strong> <InlineCode @text={{fix.when}} /></p>
              {{/if}}
              {{#each (commandsFor fix) as |command|}}
                <CodeBlock @label={{command.label}} @code={{command.code}} />
              {{/each}}
              {{#if fix.steps}}
                <div class="prose">{{trustHTML fix.steps}}</div>
              {{/if}}
              {{#if fix.url}}
                <p><a href={{fix.url}}>{{fix.url}}</a></p>
              {{/if}}
            </li>
          {{/each}}
        </ol>
      </section>

      {{#if @entry.awaiting.length}}
        <section>
          <h2 id="waiting-for-a-release">Waiting for a release</h2>
          <ul class="awaiting">
            {{#each @entry.awaiting as |item|}}
              <li>
                <h3><InlineCode @text={{item.release}} /></h3>
                {{#if item.note}}
                  <div class="prose">{{trustHTML item.note}}</div>
                {{/if}}
                <ul>
                  {{#each item.pulls as |pull|}}
                    <li><a href={{pull.url}}><InlineCode @text={{pull.title}} /></a></li>
                  {{/each}}
                </ul>
                <p class="note">
                  Not merged on
                  <time datetime={{item.checked}}>{{item.checked}}</time>. Follow the links for the
                  state today.
                </p>
              </li>
            {{/each}}
          </ul>
        </section>
      {{/if}}

      {{#if @entry.reproductions.length}}
        <section>
          <h2 id="reproduction-steps">Reproduction steps</h2>
          {{#each @entry.reproductions as |reproduction|}}
            <details>
              <summary>
                {{#if reproduction.title}}<InlineCode @text={{reproduction.title}} />, with{{else}}With{{/if}}
                {{versionsOf reproduction}}
              </summary>
              <CodeBlock @label="In an empty folder" @code={{reproduction.project}} />
              {{#each reproduction.files as |file|}}
                <CodeBlock @label={{file.path}} @code={{file.content}} />
              {{/each}}
              <CodeBlock @label="In the project" @code={{reproduction.run}} />
              {{#if reproduction.result}}
                <div class="prose">{{trustHTML reproduction.result}}</div>
              {{/if}}
            </details>
          {{/each}}
        </section>
      {{/if}}

      {{#if @entry.related.length}}
        <section>
          <h2 id="related-errors">Related errors</h2>
          <ul>
            {{#each @entry.related as |slug|}}
              <li><LinkTo @route="error" @model={{slug}}><InlineCode
                    @text={{titleOf slug}}
                  /></LinkTo></li>
            {{/each}}
          </ul>
        </section>
      {{/if}}

      {{#if @entry.links.length}}
        <section>
          <h2 id="read-more">Read more</h2>
          <ul>
            {{#each @entry.links as |link|}}
              <li><a href={{link.url}}>{{link.title}}</a></li>
            {{/each}}
          </ul>
        </section>
      {{/if}}

      <p class="edit"><a href={{editUrl @entry.slug}}>Edit this page on GitHub</a></p>
    </article>
    <div class="contents"><Contents @entry={{@entry}} /></div>
  </div>

  <style scoped>
    .contents {
      display: none;
    }

    /* The contents go in the empty margin of the page, and take from the text only what does not fit there. */
    @media (width >= 62rem) {
      .layout {
        display: grid;
        grid-template-columns: minmax(0, 1fr) 15rem;
        gap: 2.5rem;
        margin-right: calc(-1 * min(17.5rem, (100vw - 100%) / 2 - 2rem));
      }

      .contents {
        display: block;
        position: sticky;
        top: 1.5rem;
        align-self: start;
        max-height: calc(100vh - 3rem);
        overflow-y: auto;
      }
    }

    .jump {
      margin: 0.75rem 0 0;
    }

    header {
      margin-bottom: 2rem;
    }

    h1 {
      margin: 0;
    }

    .stage {
      margin: 0.5rem 0 0;
      color: var(--muted);
    }

    .messages,
    .fixes,
    .awaiting {
      margin: 0;
      padding: 0;
      list-style: none;
    }

    .messages li + li {
      margin-top: 1.5rem;
    }

    .message {
      background: var(--error-surface);
      color: var(--error-text);
      white-space: pre-wrap;
      overflow-wrap: anywhere;
    }

    .origin {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      gap: 0.5rem 1rem;
      margin-top: 0.5rem;
      font-size: 0.9375rem;
    }

    .origin span:first-child {
      margin-right: auto;
    }

    .note {
      margin: 0.35rem 0 0;
      color: var(--muted);
      font-size: 0.9375rem;
    }

    .fixes > li {
      padding: 1.25rem 0;
      border-top: 1px solid var(--line);
    }

    .awaiting > li + li {
      margin-top: 1.5rem;
    }

    .awaiting h3,
    .fixes h3 {
      margin: 0;
    }

    .when {
      margin: 0.35rem 0 0;
    }

    details {
      padding: 0.75rem 1rem;
      border: 1px solid var(--line);
      border-radius: 8px;
    }

    details + details {
      margin-top: 0.75rem;
    }

    summary {
      cursor: pointer;
    }

    .edit {
      margin-top: 3rem;
    }
  </style>
</template> satisfies TOC<{ Args: { entry: ErrorEntry } }>;
