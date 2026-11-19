import type { Locale } from "../config";
import { en, type Messages } from "./en";
import { fa } from "./fa";

export type { Messages };
const dictionaries: Record<Locale, Messages> = { en, fa };
export const getMessages = (locale: Locale): Messages => dictionaries[locale];
