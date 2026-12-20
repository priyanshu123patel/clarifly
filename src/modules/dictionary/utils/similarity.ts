import type { DictionaryEntry } from "../types/dictionary.types";
import { levenshtein } from "./levenshtein";
import { normalizeWord } from "./normalizeWord";

export function findClosestWord(
    words: DictionaryEntry[],
    target: string
) {
    const normalized = normalizeWord(target);

    let best: DictionaryEntry | null = null;
    let minDistance = Infinity;

    for (const word of words) {

        const distance = levenshtein(
            normalized,
            normalizeWord(word.word)
        );

        if (distance < minDistance) {
            minDistance = distance;
            best = word;
        }

    }

    if (minDistance <= 2)
        return best;

    return null;
}