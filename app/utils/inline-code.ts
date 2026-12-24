export interface Part {
  text: string;
  isCode: boolean;
}

/** Splits text at its `code`, the only Markdown that titles and notes can have. */
export function splitInlineCode(text: string): Part[] {
  return text
    .split(/(`[^`]+`)/)
    .filter((part) => part !== "")
    .map((part) =>
      /^`[^`]+`$/.test(part)
        ? { text: part.slice(1, -1), isCode: true }
        : { text: part, isCode: false },
    );
}
