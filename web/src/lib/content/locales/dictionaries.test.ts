import { describe, expect, it } from "vitest";
import { defaultLocale, locales } from "../../i18n/config";
import { placeholdersOf } from "../../i18n/format";
import { dictionaries } from ".";

/**
 * Translation consistency: every locale's dictionary must mirror the source
 * (default-locale) dictionary. TypeScript already enforces the shape; these
 * checks catch what types cannot — empty strings and `{placeholder}` drift,
 * which would render as blank text or a raw "{name}" at runtime.
 */

type Issue = string;

const PLURAL_CATEGORIES = new Set<string>(["zero", "one", "two", "few", "many", "other"]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === "object" && value !== null && !Array.isArray(value);

/** `PluralForms`: an object whose keys are all plural categories, `other` included. */
const isPluralForms = (value: unknown): value is Record<string, string> =>
  isRecord(value) &&
  "other" in value &&
  Object.entries(value).every(([key, form]) => PLURAL_CATEGORIES.has(key) && typeof form === "string");

const samePlaceholders = (a: string, b: string): boolean =>
  placeholdersOf(a).join(",") === placeholdersOf(b).join(",");

/** Strings anywhere inside a value, for the empty-string check. */
function leafStrings(value: unknown, path: string): Array<[string, string]> {
  if (typeof value === "string") return [[path, value]];
  if (Array.isArray(value)) return value.flatMap((item, index) => leafStrings(item, `${path}[${index}]`));
  if (isRecord(value)) return Object.entries(value).flatMap(([key, item]) => leafStrings(item, `${path}.${key}`));
  return [];
}

/**
 * Compare a translation against the source at the same path. Plural forms may
 * differ in which categories they list (Korean has only `other`), and string
 * lists such as keywords may differ in length; everything else must line up.
 */
function compare(source: unknown, translation: unknown, path: string): Issue[] {
  if (typeof source === "string") {
    if (typeof translation !== "string") return [`${path}: expected a string`];
    return samePlaceholders(source, translation)
      ? []
      : [`${path}: placeholders {${placeholdersOf(translation).join(", ")}} ≠ {${placeholdersOf(source).join(", ")}}`];
  }

  if (isPluralForms(source)) {
    if (!isPluralForms(translation)) return [`${path}: expected plural forms`];
    const expected = source.other ?? "";
    return Object.entries(translation)
      .filter(([, form]) => !samePlaceholders(form, expected))
      .map(([category]) => `${path}.${category}: placeholders differ from the source's "other" form`);
  }

  if (Array.isArray(source)) {
    if (!Array.isArray(translation)) return [`${path}: expected a list`];
    if (source.every((item) => typeof item === "string")) return [];
    if (source.length !== translation.length) return [`${path}: ${translation.length} items ≠ ${source.length}`];
    return source.flatMap((item, index) => compare(item, translation[index], `${path}[${index}]`));
  }

  if (isRecord(source)) {
    if (!isRecord(translation)) return [`${path}: expected an object`];
    const keys = new Set([...Object.keys(source), ...Object.keys(translation)]);
    return [...keys].flatMap((key) =>
      key in source && key in translation
        ? compare(source[key], translation[key], `${path}.${key}`)
        : [`${path}.${key}: missing in ${key in source ? "translation" : "source"}`],
    );
  }

  return [];
}

describe("dictionaries", () => {
  it.each(locales)("%s has no empty strings", (locale) => {
    const empty = leafStrings(dictionaries[locale], locale)
      .filter(([, text]) => text.trim() === "")
      .map(([path]) => path);
    expect(empty).toEqual([]);
  });

  it.each(locales.filter((locale): boolean => locale !== defaultLocale))(
    "%s mirrors the source dictionary's structure and placeholders",
    (locale) => {
      expect(compare(dictionaries[defaultLocale], dictionaries[locale], locale)).toEqual([]);
    },
  );
});
