/**
 * JSON value type plus a tokenizer that splits pretty-printed JSON into typed
 * tokens per line, so code panels can syntax-highlight it without a library.
 *
 * Invariant (enforced by json.test.ts): joining every line's indent and token
 * text reproduces `JSON.stringify(value, null, indentSize)` exactly.
 */

export type JsonValue = string | number | boolean | null | JsonValue[] | { [key: string]: JsonValue };

export type JsonTokenKind = "key" | "string" | "number" | "literal" | "punctuation";

export interface JsonToken {
  kind: JsonTokenKind;
  text: string;
}

export interface JsonLine {
  /** Leading spaces before the first token. */
  indent: number;
  tokens: JsonToken[];
}

const token = (kind: JsonTokenKind, text: string): JsonToken => ({ kind, text });

const scalarToken = (value: string | number | boolean | null): JsonToken => {
  if (typeof value === "string") return token("string", JSON.stringify(value));
  if (typeof value === "number") return token("number", JSON.stringify(value));
  return token("literal", String(value));
};

/** Tokenize `value` as pretty-printed JSON, one entry per output line. */
export function tokenizeJson(value: JsonValue, indentSize = 2): JsonLine[] {
  const lines: JsonLine[] = [];

  /**
   * Emit `node` starting on the current line (`prefix` holds tokens already on
   * it, e.g. a key) and append `suffix` (a trailing comma) after its last token.
   */
  const emit = (node: JsonValue, depth: number, prefix: JsonToken[], suffix: JsonToken[]): void => {
    const indent = depth * indentSize;

    if (node === null || typeof node !== "object") {
      lines.push({ indent, tokens: [...prefix, scalarToken(node), ...suffix] });
      return;
    }

    const isArray = Array.isArray(node);
    const [open, close] = isArray ? ["[", "]"] : ["{", "}"];
    const entries: Array<[string | null, JsonValue]> = isArray
      ? node.map((item): [null, JsonValue] => [null, item])
      : Object.entries(node);

    if (entries.length === 0) {
      lines.push({ indent, tokens: [...prefix, token("punctuation", open + close), ...suffix] });
      return;
    }

    lines.push({ indent, tokens: [...prefix, token("punctuation", open)] });
    entries.forEach(([key, child], index) => {
      const keyTokens = key === null ? [] : [token("key", JSON.stringify(key)), token("punctuation", ": ")];
      const comma = index < entries.length - 1 ? [token("punctuation", ",")] : [];
      emit(child, depth + 1, keyTokens, comma);
    });
    lines.push({ indent, tokens: [token("punctuation", close), ...suffix] });
  };

  emit(value, 0, [], []);
  return lines;
}

/** Plain text of tokenized lines — the inverse of `tokenizeJson`. */
export const linesToText = (lines: readonly JsonLine[]): string =>
  lines.map((line) => " ".repeat(line.indent) + line.tokens.map((t) => t.text).join("")).join("\n");

/**
 * JSON for embedding inside an inline `<script>` (e.g. JSON-LD). Escapes the
 * characters that could close the script element or start an HTML comment,
 * plus the line separators that are invalid in pre-ES2019 JavaScript strings.
 * The output is still valid JSON with the same value.
 */
export function toInlineScriptJson(value: JsonValue): string {
  return JSON.stringify(value)
    .replace(/</g, "\\u003c")
    .replace(/>/g, "\\u003e")
    .replace(/&/g, "\\u0026")
    .replace(/\u2028/g, "\\u2028")
    .replace(/\u2029/g, "\\u2029");
}
