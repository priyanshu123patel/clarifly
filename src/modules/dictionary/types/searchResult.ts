import type { DictionaryEntry } from "./dictionary.types";

export type DictionarySearchResult =
    | {
          found: true;
          entry: DictionaryEntry;
      }
    | {
          found: false;
          suggestion: DictionaryEntry | null;
      };