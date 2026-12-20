export function normalizeWord(word: string): string {
    return word
        .trim()
        .toLowerCase()
        .replace(/[^\w]/g, "")
        .replace(/s$/, "");
}