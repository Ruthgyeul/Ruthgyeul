/**
 * Message formatting for dictionary strings — pure functions, no React.
 *
 * Templates use named placeholders (`"{count} days ago"`), filled by
 * `interpolate`. Count-dependent wording is a set of plural forms chosen with
 * `Intl.PluralRules`, so each language declares only the forms it needs
 * (English: one/other; Korean: other).
 */

export type MessageVars = Readonly<Record<string, string | number>>;

/** Plural forms keyed by `Intl.PluralRules` category; `other` is always required. */
export type PluralForms = Partial<Record<Intl.LDMLPluralRule, string>> & { other: string };

const PLACEHOLDER = /\{(\w+)\}/g;

/** Replace every `{name}` with `vars.name`; unknown placeholders are left as written. */
export const interpolate = (template: string, vars: MessageVars): string =>
  template.replace(PLACEHOLDER, (match, name: string) => {
    const value = vars[name];
    return value === undefined ? match : String(value);
  });

export type TemplatePart = { text: string } | { name: string };

/**
 * Split a template into literal text and placeholder names, so a renderer can
 * put elements (e.g. inline code) where the placeholders are:
 * "Use {x} now" → [{ text: "Use " }, { name: "x" }, { text: " now" }].
 */
export function splitTemplate(template: string): TemplatePart[] {
  const parts: TemplatePart[] = [];
  let last = 0;
  for (const match of template.matchAll(PLACEHOLDER)) {
    const index = match.index ?? 0;
    if (index > last) parts.push({ text: template.slice(last, index) });
    parts.push({ name: match[1] ?? "" });
    last = index + match[0].length;
  }
  if (last < template.length) parts.push({ text: template.slice(last) });
  return parts;
}

/** Names of the placeholders a template uses, sorted and de-duplicated. */
export const placeholdersOf = (template: string): string[] =>
  [...new Set([...template.matchAll(PLACEHOLDER)].map((match) => match[1] ?? ""))].sort();

/** Pick the plural form for `count` in `locale` (cardinal by default, or ordinal: 1st, 2nd…). */
export function selectPlural(
  locale: string,
  count: number,
  forms: PluralForms,
  type: Intl.PluralRuleType = "cardinal",
): string {
  const category = new Intl.PluralRules(locale, { type }).select(count);
  return forms[category] ?? forms.other;
}

/** Choose the plural form for `count` and fill it, with `{count}` always available. */
export const formatPlural = (
  locale: string,
  count: number,
  forms: PluralForms,
  vars: MessageVars = {},
  type: Intl.PluralRuleType = "cardinal",
): string => interpolate(selectPlural(locale, count, forms, type), { count, ...vars });
