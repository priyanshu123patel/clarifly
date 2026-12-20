import type { DictionaryEntry } from "../types/dictionary.types";
import { normalizeWord } from "./normalizeWord";

export function searchWord(
    words: DictionaryEntry[],
    target: string
) {
    const normalized = normalizeWord(target);

    return words.find(
        word =>
            normalizeWord(word.word) === normalized
    ) ?? null;
}