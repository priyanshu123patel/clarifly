import type { SavedWord } from "../types/savedWord.types";

type Props = {
    savedWords: SavedWord[];
    onWordClick: (word: string) => void;
    onRemove: (word: string) => void;
};

export default function SavedWordsCard({
    savedWords,
    onWordClick,
    onRemove,
}: Props) {

    if (savedWords.length === 0) {
        return null;
    }

    return (
        <div className="mt-4 rounded-xl border p-4">

            <h2 className="mb-3 flex font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#F9DB78"><path d="M200-120v-640q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v640L480-240 200-120Z"/></svg> 
                <div className="ml-1">Saved Words</div>
            </h2>

            <div className="space-y-2">

                {savedWords.map((item) => (

                    <div
                        key={`${item.word}-${item.savedAt}`}
                        className="flex items-center justify-between rounded-lg border p-2"
                    >

                        <button
                            type="button"
                            onClick={() => onWordClick(item.word)}
                            className="flex-1 text-left"
                        >
                            {item.word}
                        </button>

                        <button
                            type="button"
                            onClick={() => onRemove(item.word)}
                            className="px-2"
                            aria-label={`Remove ${item.word} from saved words`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#F9DB78"><path d="M200-120v-640q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v640L480-240 200-120Z"/></svg>
                        </button>

                    </div>

                ))}

            </div>
        </div>
    );
}