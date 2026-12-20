import { useState } from "react";
import { copyToClipboard } from "../../utils/copyToClipboard";
import SpeechService from "../../services/speech.services";

import useSummarization from "../../../hooks/useSummary";
import SummaryCard from "../../../modules/summary/components/SummaryCard";


type Props = {
    words: number;
    characters: number;
    sentences: number;
    readingTime: number;
    type: string;
    text: string;
    onSummarize: () => void;
    summarizing: boolean;
};

export default function ReadingAnalysisCard({
    words,
    characters,
    sentences,
    readingTime,
    type,
    text,
    onSummarize,
    summarizing
}: Props) {

    const [showSummary, setShowSummary] = useState(false);

    const {
        result,
        loading,
        error,
        // summarize,
        clearSummary,
    } = useSummarization();
    function handleCloseSummary() {
        setShowSummary(false);
        clearSummary();
    }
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

    const canSummarize = type === "paragraph";

    return (
        <div className="space-y-3 rounded-xl border p-4">

            <h2 className="flex font-semibold">
                <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M288-288h72v-192h-72v192Zm312 0h72v-384h-72v384Zm-156 0h72v-144h-72v144Zm0-192h72v-72h-72v72ZM216-144q-29.7 0-50.85-21.15Q144-186.3 144-216v-528q0-29.7 21.15-50.85Q186.3-816 216-816h528q29.7 0 50.85 21.15Q816-773.7 816-744v528q0 29.7-21.15 50.85Q773.7-144 744-144H216Zm0-72h528v-528H216v528Zm0-528v528-528Z" /></svg>
                <div className="ml-2" >Reading Analysis</div>
            </h2>

            <div className="grid grid-cols-2 gap-2">

                <div className="rounded-lg border p-3 border-blue-400 border-l-4">
                    <p className="text-xs opacity-60">
                        Words
                    </p>

                    <p className="text-lg font-semibold">
                        {words}
                    </p>
                </div>

                <div className="rounded-lg border p-3 border-yellow-400 border-l-4">
                    <p className="text-xs opacity-60">
                        Characters
                    </p>

                    <p className="text-lg font-semibold">
                        {characters}
                    </p>
                </div>


                <div className="rounded-lg border p-3 border-red-400 border-l-4">
                    <p className="text-xs opacity-60">
                        Sentences
                    </p>

                    <p className="text-lg font-semibold">
                        {sentences}
                    </p>
                </div>

                <div className="rounded-lg border p-3 border-green-400 border-l-4">
                    <p className="text-xs opacity-60">
                        Reading Time
                    </p>

                    <p className="text-lg font-semibold">
                        {readingTime} sec
                    </p>
                </div>

                <div className="rounded-lg border p-3 border-purple-400 border-l-4 row-span-3">
                    <p className="text-xs opacity-60">
                        Text Type
                    </p>

                    <p className="text-lg font-semibold capitalize">
                        {type}
                    </p>
                </div>

                <div className="rounded-lg border p-1 border-purple-400 border-l-4 hover:bg-gray-100 cursor-pointer">
                    <button
                        onClick={handleCopy}
                        className="rounded-lg flex p-2 pl-1 justify-center cursor-pointer"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M360-240q-29.7 0-50.85-21.15Q288-282.3 288-312v-480q0-29.7 21.15-50.85Q330.3-864 360-864h384q29.7 0 50.85 21.15Q816-821.7 816-792v480q0 29.7-21.15 50.85Q773.7-240 744-240H360Zm0-72h384v-480H360v480ZM216-96q-29.7 0-50.85-21.15Q144-138.3 144-168v-552h72v552h456v72H216Zm144-216v-480 480Z" /></svg>
                        <div className="ml-2">Copy</div>
                    </button>
                </div>

                <div className="rounded-lg border p-1 border-purple-400 border-l-4 hover:bg-gray-100 cursor-pointer">
                    <button
                        onClick={handleSpeak}
                        className="rounded-lg flex p-2 pl-1 justify-center cursor-pointer"
                    >
                        <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M552-152v-75q86-23 139-93.26 53-70.25 53-159.5 0-89.24-53.5-158.74Q637-708 552-734v-75q116 25 190 117t74 211q0 119-73.5 211.5T552-152ZM144-385v-192h144l192-192v576L288-385H144Zm408 55v-302q45.12 20.4 70.56 61.2Q648-530 648-480.52q0 48.52-25.44 89.23Q597.12-350.59 552-330ZM408-595l-90 90H216v48h102l90 90v-228Zm-91 113Z" /></svg>
                        <div className="ml-2">Speak</div>
                    </button>
                </div>

                {canSummarize && (
                    <div className="rounded-lg border p-1 border-purple-400 border-l-4 hover:bg-gray-100 cursor-pointer">
                        <button

                            onClick={onSummarize}
                            disabled={summarizing || !text.trim()}
                            className="rounded-lg flex p-2 pl-1 justify-center cursor-pointer"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M200-120q-33 0-56.5-23.5T120-200v-560q0-33 23.5-56.5T200-840h440l200 200v440q0 33-23.5 56.5T760-120H200Zm0-80h560v-400H600v-160H200v560Zm40-80h480v-80H240v80Zm0-160h480v-80H240v80Zm0-160h280v-80H240v80Z" /></svg>

                            <span className="ml-2">
                                {summarizing ? "..." : "Summarize"}
                            </span>
                        </button>
                    </div>

                )}
                {showSummary && loading && (
                    <div className="rounded-xl border p-4 text-sm opacity-70">
                        Preparing summary...
                    </div>
                )}

                {showSummary && error && (
                    <div className="space-y-2 rounded-xl border p-4 text-sm text-red-600">

                        <p>
                            !!! {error}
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

        </div>
    );
}