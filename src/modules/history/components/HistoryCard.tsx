import type { HistoryEntry } from "../types/history.types";

type Props = {
    history: HistoryEntry[];
    onWordClick: (word: string) => void;
    onRemove: (word: string) => void;
    onClear: () => void;
    isSaved: (word: string) => boolean;
    onToggleSave: (word: string) => void;
};

export default function HistoryCard({
    history,
    onWordClick,
    onRemove,
    onClear,
    isSaved,
    onToggleSave
}: Props) {

    if (history.length === 0) {
        return null;
    }

    return (
        <div className="mt-4 rounded-xl border p-4">
            <div className="mb-3 flex items-center justify-between">
                <h2 className="flex font-semibold">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M574.5-774.5Q560-789 560-810t14.5-35.5Q589-860 610-860t35.5 14.5Q660-831 660-810t-14.5 35.5Q631-760 610-760t-35.5-14.5Zm0 660Q560-129 560-150t14.5-35.5Q589-200 610-200t35.5 14.5Q660-171 660-150t-14.5 35.5Q631-100 610-100t-35.5-14.5Zm160-520Q720-649 720-670t14.5-35.5Q749-720 770-720t35.5 14.5Q820-691 820-670t-14.5 35.5Q791-620 770-620t-35.5-14.5Zm0 380Q720-269 720-290t14.5-35.5Q749-340 770-340t35.5 14.5Q820-311 820-290t-14.5 35.5Q791-240 770-240t-35.5-14.5Zm60-190Q780-459 780-480t14.5-35.5Q809-530 830-530t35.5 14.5Q880-501 880-480t-14.5 35.5Q851-430 830-430t-35.5-14.5ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880v80q-134 0-227 93t-93 227q0 134 93 227t227 93v80Zm132-212L440-464v-216h80v184l148 148-56 56Z"/></svg> 
                    <div className="ml-1">Recent Searches</div>
                </h2>

                <button
                    type="button"
                    onClick={onClear}
                    className="text-xs text-red-500"
                >
                    Clear All
                </button>
            </div>

            <div className="space-y-2">

                {history.map((item) => (

                    <div
                        key={`${item.word}-${item.searchedAt}`}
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
                            onClick={() => onToggleSave(item.word)}
                            className="px-1"
                            aria-label={`Save ${item.word}`}
                        >
                            {isSaved(item.word) ? <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#F9DB78"><path d="M200-120v-640q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v640L480-240 200-120Z"/></svg> : <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#EAC452"><path d="M200-120v-640q0-33 23.5-56.5T280-840h400q33 0 56.5 23.5T760-760v640L480-240 200-120Zm80-122 200-86 200 86v-518H280v518Zm0-518h400-400Z"/></svg>}
                        </button>

                        <button
                            type="button"
                            onClick={() => onRemove(item.word)}
                            className="px-2"
                            aria-label={`Remove ${item.word} from history`}
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="rgb(230,0,0)"><path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm400-600H280v520h400v-520ZM360-280h80v-360h-80v360Zm160 0h80v-360h-80v360ZM280-720v520-520Z"/></svg>
                        </button>

                    </div>

                ))}

            </div>
        </div>
    );
}