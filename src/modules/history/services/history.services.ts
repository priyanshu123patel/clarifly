import type { HistoryEntry } from "../types/history.types";

class HistoryService {

    async getAll(): Promise<HistoryEntry[]> {

        const result = await chrome.storage.local.get("history");

        const history = (result.history ?? []) as HistoryEntry[];

        return history;

    }

    async save(word: string): Promise<void> {

        const history = await this.getAll();

        const filteredHistory = history.filter(
            (item) =>
                item.word.toLowerCase() !== word.toLowerCase()
        );

        filteredHistory.unshift({
            word,
            searchedAt: Date.now()
        });

        await chrome.storage.local.set({
            history: filteredHistory.slice(0, 100)
        });
    }
    async remove(word: string): Promise<void> {

        const history = await this.getAll();

        const updatedHistory = history.filter(
            (item) => item.word.toLowerCase() !== word.toLowerCase()
        );

        await chrome.storage.local.set({
            history: updatedHistory
        });
    }
    async clear(): Promise<void> {
        await chrome.storage.local.remove("history");
    }
}

export default new HistoryService();