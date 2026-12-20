import { useEffect, useState } from "react";
import HistoryService from "../modules/history/services/history.services";
import type { HistoryEntry } from "../modules/history/types/history.types";

export default function useHistory() {

    const [history, setHistory] = useState<HistoryEntry[]>([]);

    useEffect(() => {

        async function load() {

            const data = await HistoryService.getAll();

            setHistory(data);

        }

        load();

    }, []);

    async function remove(word: string) {

        await HistoryService.remove(word);

        setHistory((current) =>
            current.filter(
                (item) =>
                    item.word.toLowerCase() !== word.toLowerCase()
            )
        );
    }
    async function clear() {
        await HistoryService.clear();
        setHistory([]);
    }

    return {
        history,
        remove,
        clear
    };
}