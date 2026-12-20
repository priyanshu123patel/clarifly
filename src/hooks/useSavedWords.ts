import { useEffect, useState } from "react";

import SavedWordService from "../modules/history/services/savedWord.services";
import type { SavedWord } from "../modules/history/types/savedWord.types";

export default function useSavedWords() {

    const [savedWords, setSavedWords] = useState<SavedWord[]>([]);

    useEffect(() => {

        async function load() {

            const data = await SavedWordService.getAll();

            setSavedWords(data);

        }

        load();

    }, []);

    async function save(word: string) {

        await SavedWordService.save(word);

        const data = await SavedWordService.getAll();

        setSavedWords(data);
    }

    async function remove(word: string) {

        await SavedWordService.remove(word);

        setSavedWords((current) =>
            current.filter(
                (item) =>
                    item.word.toLowerCase() !== word.toLowerCase()
            )
        );
    }

    function isSaved(word: string) {

        return savedWords.some(
            (item) =>
                item.word.toLowerCase() === word.toLowerCase()
        );
    }

    async function toggle(word: string) {

        if (isSaved(word)) {
            await remove(word);
        } else {
            await save(word);
        }
    }

    return {
        savedWords,
        save,
        remove,
        isSaved,
        toggle
    };
}