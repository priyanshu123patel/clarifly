import type { SavedWord } from "../types/savedWord.types";

class SavedWordService {

    async getAll(): Promise<SavedWord[]> {

        const result = await chrome.storage.local.get("savedWords");

        return (result.savedWords as SavedWord[]) ?? [];
    }

    async save(word: string): Promise<void> {

        const savedWords = await this.getAll();

        const alreadySaved = savedWords.some(
            (item) =>
                item.word.toLowerCase() === word.toLowerCase()
        );

        if (alreadySaved) {
            return;
        }

        savedWords.unshift({
            word,
            savedAt: Date.now()
        });

        await chrome.storage.local.set({
            savedWords
        });
    }

    async remove(word: string): Promise<void> {

        const savedWords = await this.getAll();

        const updated = savedWords.filter(
            (item) =>
                item.word.toLowerCase() !== word.toLowerCase()
        );

        await chrome.storage.local.set({
            savedWords: updated
        });
    }

    async isSaved(word: string): Promise<boolean> {

        const savedWords = await this.getAll();

        return savedWords.some(
            (item) =>
                item.word.toLowerCase() === word.toLowerCase()
        );
    }
}

export default new SavedWordService();