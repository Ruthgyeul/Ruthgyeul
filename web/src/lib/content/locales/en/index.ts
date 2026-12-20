import type { Dictionary } from "../../dictionary";
import { activities } from "./activities";
import { docs } from "./docs";
import { landing } from "./landing";
import { profile } from "./profile";
import { ui } from "./ui";

/** English — the source language every other dictionary is translated from. */
export const en: Dictionary = { ui, landing, docs, profile, activities };
