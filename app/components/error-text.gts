import { splitPlaceholders } from "#utils/placeholders.ts";

import type { TOC } from "@ember/component/template-only";

/**
 * The exact text of an error, with its placeholders marked.
 * It renders inside `pre`, so the template adds no whitespace of its own.
 */
export const ErrorText = <template>
  {{~#each (splitPlaceholders @text) as |part|~}}
    {{~#if part.isPlaceholder~}}<var
        class="placeholder"
      >{{part.text}}</var>{{~else~}}{{part.text}}{{~/if~}}
  {{~/each~}}
</template> satisfies TOC<{ Args: { text: string } }>;
