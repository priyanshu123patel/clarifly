import { useState } from "react";

import { copyToClipboard } from "../../../shared/utils/copyToClipboard";
import SpeechService from "../../../shared/services/speech.services";

import useSummarization from "../../../hooks/useSummary";
import SummaryCard from "../../../modules/summary/components/SummaryCard";

type Props = {
    text: string;
    onSummarize: () => void;
    summarizing: boolean;
};

export default function ActionButtons({ text, onSummarize, summarizing }: Props) {

    const [showSummary, setShowSummary] = useState(false);

    const {
        result,
        loading,
        error,
        // summarize,
        clearSummary,
    } = useSummarization();

    async function handleCopy() {

        const copied = await copyToClipboard(text);

        if (copied) {
            alert("Copied!");
        }
    }

    function handleSpeak() {

        if (!text.trim()) {
            alert("No text selected!");
            return;
        }

        SpeechService.speak(text, undefined as any);
    }

    // async function handleSummarize() {

    //     if (!text.trim()) {
    //         alert("No text selected!");
    //         return;
    //     }

    //     setShowSummary(true);

    //     await summarize(text);
    // }

    function handleCloseSummary() {
        setShowSummary(false);
        clearSummary();
    }

    return (
        <div className="space-y-3">

            <div className="grid grid-cols-3 gap-3">

                <button
                    type="button"
                    onClick={handleCopy}
                    className="flex cursor-pointer justify-center rounded-lg border p-2 hover:bg-gray-100"
                >
                    📋
                    <span className="ml-2">
                        Copy
                    </span>
                </button>

                <button
                    type="button"
                    onClick={handleSpeak}
                    className="flex cursor-pointer justify-center rounded-lg border p-2 hover:bg-gray-100"
                >
                    🔊
                    <span className="ml-2">
                        Speak
                    </span>
                </button>

                <button
                    type="button"
                    onClick={onSummarize}
                    disabled={summarizing || !text.trim()}
                    className="flex cursor-pointer justify-center rounded-lg border p-2 hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50"
                >
                    🧠
                    <span className="ml-2">
                        {summarizing ? "..." : "Summarize"}
                    </span>
                </button>

            </div>

            {showSummary && loading && (
                <div className="rounded-xl border p-4 text-sm opacity-70">
                    Preparing summary...
                </div>
            )}

            {showSummary && error && (
                <div className="space-y-2 rounded-xl border p-4 text-sm">

                    <p>
                        ⚠️ {error}
                    </p>

                    <button
                        type="button"
                        onClick={handleCloseSummary}
                        className="rounded-md border px-3 py-1 text-xs"
                    >
                        Close
                    </button>

                </div>
            )}

            {showSummary && result && (
                <div className="space-y-2">

                    <SummaryCard result={result} />

                    <button
                        type="button"
                        onClick={handleCloseSummary}
                        className="w-full rounded-lg border p-2 text-sm hover:bg-gray-100"
                    >
                        Close Summary
                    </button>

                </div>
            )}

        </div>
    );
}