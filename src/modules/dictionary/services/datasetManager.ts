import DictionaryLoader from "./dictionaryLoader";
import type { DictionaryEntry } from "../types/dictionary.types";

class DatasetManager {

    private cache = new Map<string, DictionaryEntry[]>();

    async load(letter: string): Promise<DictionaryEntry[]> {

        letter = letter.toUpperCase();

        if (this.cache.has(letter)) {
            return this.cache.get(letter)!;
        }

        const data = await DictionaryLoader.load(letter);

        this.cache.set(letter, data);

        return data;
    }

    clearCache() {
        this.cache.clear();
    }

    async preload(letter: string) {
        await this.load(letter);
    }

}

export default new DatasetManager();