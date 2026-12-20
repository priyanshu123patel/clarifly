import DatasetManager from "./datasetManager";
import { searchWord } from "../utils/search";
import { findClosestWord } from "../utils/similarity";
import type { DictionarySearchResult } from "../types/searchResult";
import HistoryService from "../../history/services/history.services";

class DictionaryService {

    async find(word: string): Promise<DictionarySearchResult> {

        if (!word.trim()) {
            return {
                found: false,
                suggestion: null
            };
        }

        const letter = word[0].toUpperCase();

        const words = await DatasetManager.load(letter);

        const entry = searchWord(words, word);

        if (entry) {
            await HistoryService.save(word);
            return {
                found: true,
                entry
            };
        }

        const suggestion = findClosestWord(words, word);

        return {
            found: false,
            suggestion
        };
    }
}

export default new DictionaryService();