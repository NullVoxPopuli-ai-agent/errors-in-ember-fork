import Component from "@glimmer/component";
import { tracked } from "@glimmer/tracking";
import { on } from "@ember/modifier";

export class CopyButton extends Component<{ Args: { text: string; label: string } }> {
  @tracked status = "Copy";

  copy = async () => {
    try {
      await navigator.clipboard.writeText(this.args.text);
      this.status = "Copied";
    } catch {
      this.status = "Couldn't copy";
    }
  };

  <template>
    <button type="button" class="copy" aria-label="Copy {{@label}}" {{on "click" this.copy}}>
      <span aria-live="polite">{{this.status}}</span>
    </button>

    <style scoped>
      .copy {
        padding: 0.2rem 0.6rem;
        border: 1px solid var(--line);
        border-radius: 6px;
        background: var(--surface);
        color: inherit;
        font: inherit;
        font-size: 0.8125rem;
        cursor: pointer;
      }

      .copy:hover {
        border-color: currentColor;
      }
    </style>
  </template>
}
