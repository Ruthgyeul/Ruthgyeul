import type { Locale } from "../../i18n/config";
import type { Dictionary } from "../dictionary";
import { en } from "./en";
import { ko } from "./ko";

/** Every configured locale must have a dictionary; the type enforces it. */
export const dictionaries: Record<Locale, Dictionary> = { en, ko };
