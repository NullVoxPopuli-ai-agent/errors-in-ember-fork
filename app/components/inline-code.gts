import { splitInlineCode } from "#utils/inline-code.ts";

import type { TOC } from "@ember/component/template-only";

/** Text with its `code` parts in code elements. */
export const InlineCode = <template>
  {{~#each (splitInlineCode @text) as |part|~}}
    {{~#if part.isCode~}}<code>{{part.text}}</code>{{~else~}}{{part.text}}{{~/if~}}
  {{~/each~}}
</template> satisfies TOC<{ Args: { text: string } }>;
