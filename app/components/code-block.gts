import { CopyButton } from "#components/copy-button.gts";

import type { TOC } from "@ember/component/template-only";

/** Code with a label, such as a file name, and a button to copy it. */
export const CodeBlock = <template>
  <figure>
    <figcaption>
      {{@label}}
      <CopyButton @text={{@code}} @label={{@label}} />
    </figcaption>
    <pre><code>{{@code}}</code></pre>
  </figure>

  <style scoped>
    figure {
      margin: 1rem 0 0;
    }

    figcaption {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 1rem;
      margin-bottom: 0.35rem;
      color: var(--muted);
      font-size: 0.875rem;
    }
  </style>
</template> satisfies TOC<{ Args: { label: string; code: string } }>;
