/**
 * Join class names, skipping falsy values.
 * Tiny on purpose — enough for conditional Tailwind classes without a dependency.
 */
export const cn = (...classes: Array<string | false | null | undefined>): string =>
  classes.filter(Boolean).join(" ");
