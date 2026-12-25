import { splitPlaceholders } from "./placeholders.ts";

import type { ErrorSummary } from "#app/types.ts";

export interface Result {
  error: ErrorSummary;
  /** The wording that matches best. */
  message: ErrorSummary["messages"][number];
}

/** How far apart the two sides of a placeholder can be, in characters. */
const MAX_PLACEHOLDER = 400;

/** The least fixed text that a wording needs to be recognized inside a pasted log. */
const MIN_FIXED = 12;

/** The least share of the words of a search, by weight, that a result has to contain. */
const MIN_COVERAGE = 0.5;

/** Makes texts comparable: terminal colors, line wraps, letter case and quote style do not matter. */
function normalize(text: string): string {
  return (
    text
      // eslint-disable-next-line no-control-regex
      .replaceAll(/\u001b\[[0-9;]*m/g, "")
      .replaceAll(/[‘’`]/g, "'")
      .replaceAll(/[“”]/g, '"')
      .replaceAll(/\s+/g, " ")
      .toLowerCase()
  );
}

function wordsOf(text: string): string[] {
  return [...new Set(text.match(/[a-z0-9]+/g))];
}

/** Whether `parts` occur in `text` in order, each close after the one before it. */
function containsParts(text: string, parts: string[]): boolean {
  const [first = "", ...rest] = parts;

  for (let start = text.indexOf(first); start !== -1; start = text.indexOf(first, start + 1)) {
    let end = start + first.length;

    const found = rest.every((part) => {
      const next = text.indexOf(part, end);

      if (next === -1 || next - end > MAX_PLACEHOLDER) return false;
      end = next + part.length;

      return true;
    });

    if (found) return true;
  }

  return false;
}

/**
 * Finds errors by what someone types or pastes. From the best match to the worst:
 *
 * 1. The search contains a whole error text, with anything in place of its placeholders.
 *    This is what a pasted stack trace or build log does.
 * 2. An error text or title contains the search.
 * 3. An error shares enough words with the search. Rare words count for more.
 */
export function createSearch(errors: ErrorSummary[]) {
  const index = errors.map((error) => {
    const title = normalize(error.title);
    const names = [error.slug, ...error.messages.map((message) => message.package)];
    const own = wordsOf(`${title} ${normalize(names.join(" "))}`);
    const messages = error.messages.map((message) => {
      const text = normalize(message.text);
      const parts = splitPlaceholders(text)
        .filter((part) => !part.isPlaceholder)
        .map((part) => part.text.trim())
        .filter((part) => part !== "");

      return {
        message,
        text,
        parts,
        fixedLength: parts.join("").length,
        words: new Set([...own, ...wordsOf(parts.join(" "))]),
      };
    });

    return { error, title, messages };
  });

  const counts = new Map<string, number>();

  for (const { messages } of index) {
    for (const word of new Set(messages.flatMap((message) => [...message.words]))) {
      counts.set(word, (counts.get(word) ?? 0) + 1);
    }
  }

  const vocabulary = [...counts.keys()];

  /** How much each word of a search counts for, and the longer words that it starts. */
  function termsOf(query: string) {
    return wordsOf(query).map((word) => ({
      word,
      weight: Math.log(1 + (index.length + 1) / (counts.get(word) ?? 0.5)),
      longer: word.length > 2 ? vocabulary.filter((other) => other.startsWith(word)) : [],
    }));
  }

  function scoreMessage(
    query: string,
    terms: ReturnType<typeof termsOf>,
    title: string,
    { text, parts, fixedLength, words }: (typeof index)[number]["messages"][number],
  ): number {
    if (fixedLength >= MIN_FIXED && containsParts(query, parts)) return 1000 + fixedLength;

    // The more of a text the search covers, the better the match.
    if (title.includes(query)) return 200 + query.length / title.length;
    if (text.includes(query)) return 100 + query.length / text.length;

    let total = 0;
    let found = 0;

    for (const { word, weight, longer } of terms) {
      total += weight;
      if (words.has(word)) found += weight;
      else if (longer.some((other) => words.has(other))) found += weight / 2;
    }

    const coverage = total === 0 ? 0 : found / total;

    return coverage >= MIN_COVERAGE ? coverage : 0;
  }

  /** `accepts` leaves out wordings. An error with no wording left is not a result. */
  return function search(
    input: string,
    accepts: (message: Result["message"]) => boolean = () => true,
  ): Result[] {
    const query = normalize(input).trim();

    if (query === "") {
      return errors.flatMap((error) => {
        const message = error.messages.find(accepts);

        return message ? [{ error, message }] : [];
      });
    }

    const terms = termsOf(query);

    return index
      .flatMap((entry) => {
        const [best] = entry.messages
          .filter((candidate) => accepts(candidate.message))
          .map((candidate) => ({
            error: entry.error,
            message: candidate.message,
            score: scoreMessage(query, terms, entry.title, candidate),
          }))
          .sort((a, b) => b.score - a.score);

        return best && best.score > 0 ? [best] : [];
      })
      .sort((a, b) => b.score - a.score)
      .map(({ error, message }) => ({ error, message }));
  };
}
