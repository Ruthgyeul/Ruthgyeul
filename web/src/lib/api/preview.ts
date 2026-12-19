import type { JsonValue } from "../json";

export interface PayloadPreview {
  value: JsonValue;
  /** Shown items vs. total, set only when a list was shortened. */
  shown?: number;
  total?: number;
}

/**
 * Shorten long top-level lists for display in a code panel, so a section's
 * example stays readable; the full payload is one click away at its endpoint.
 */
export function previewPayload(value: JsonValue, maxItems = 2): PayloadPreview {
  if (!Array.isArray(value) || value.length <= maxItems) return { value };
  return { value: value.slice(0, maxItems), shown: maxItems, total: value.length };
}
