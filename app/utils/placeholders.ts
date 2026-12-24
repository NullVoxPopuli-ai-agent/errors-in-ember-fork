export interface Part {
  text: string;
  isPlaceholder: boolean;
}

/** Splits an error text into its fixed parts and its `${placeholder}` parts. */
export function splitPlaceholders(text: string): Part[] {
  return text
    .split(/(\$\{[^}]*\})/)
    .filter((part) => part !== "")
    .map((part) =>
      /^\$\{[^}]*\}$/.test(part)
        ? { text: part.slice(2, -1), isPlaceholder: true }
        : { text: part, isPlaceholder: false },
    );
}
