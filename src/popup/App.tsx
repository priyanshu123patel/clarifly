import { useEffect, useState } from "react";

import Header from "../shared/components/Header";
import StatsCard from "../shared/components/StatsCard/";
import TextAnalyzerService from "../shared/services/textAnalyzer.services";
import HomePage from "./pages/Home";
import SettingsPage from "./pages/Settings";
import FeaturePanel from "../popup/components/FeaturePanel";
import useHistory from "../hooks/useHistory";
import HistoryCard from "../modules/history/components/HistoryCard";
// import FeaturePanel from "./components/FeaturePanel";
import useSavedWords from "../hooks/useSavedWords";
import SavedWordsCard from "../modules/history/components/savedWordsCard";
import ReadingAnalysisCard from "../shared/components/ReadingAnalysisCard";
import TranslationPanel from "../modules/language/components/TranslationPanel";
import SummaryCard from "../modules/summary/components/SummaryCard";
import useSummarization from "../hooks/useSummary";
// import re from "../modules/summary/services/summary.services";

export default function App() {
    const [selectedText, setSelectedText] = useState("");
    const [pageLanguage, setPageLanguage] =
        useState<string | null>(null);
    // const textType = getTextType(selectedText);
    const analysis = TextAnalyzerService.analyze(selectedText);
    const {
        result: summaryResult,
        loading: summarizing,
        error: summaryError,
        summarize,
    } = useSummarization();

    const [page, setPage] = useState<"home" | "settings">("home");
    const { history, remove, clear } = useHistory();
    const {
        savedWords,
        remove: removeSavedWord,
        isSaved,
        toggle
    } = useSavedWords();


    useEffect(() => {

        chrome.storage.local.get(
            ["selectedText", "pageLanguage"],
            (result) => {

                const text =
                    result.selectedText as string | undefined;

                const language =
                    result.pageLanguage as string | null | undefined;

                setSelectedText(text ?? "");
                setPageLanguage(language ?? null);
            }
        );

    }, []);

    {
        page === "home"
            ? <HomePage />
            : <SettingsPage />
    }
    // const words = useMemo(() => {
    //     if (!selectedText.trim()) return 0;
    //     return selectedText.trim().split(/\s+/).length;
    // }, [selectedText]);

    // const readingTime = Math.max(1, Math.ceil(words / 3));
    if (page === "settings") {
        return <SettingsPage />;
    }
    return (
        <main className="min-w-87.5 space-y-4 p-4">

            <div className="w-full flex items-center justify-between border-b pb-3">
                <Header />
                <button type="button" className="p-2 hover:bg-gray-200 hover: rounded-full cursor-pointer" title="Settings" onClick={() => setPage("settings")}>
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="m403-96-22-114q-23-9-44.5-21T296-259l-110 37-77-133 87-76q-2-12-3-24t-1-25q0-13 1-25t3-24l-87-76 77-133 110 37q19-16 40.5-28t44.5-21l22-114h154l22 114q23 9 44.5 21t40.5 28l110-37 77 133-87 76q2 12 3 24t1 25q0 13-1 25t-3 24l87 76-77 133-110-37q-19 16-40.5 28T579-210L557-96H403Zm77-240q60 0 102-42t42-102q0-60-42-102t-102-42q-60 0-102 42t-42 102q0 60 42 102t102 42Z" /></svg>
                </button>
            </div>
            <StatsCard
                words={analysis.words}
                readingTime={analysis.readingTime}
            />

            <ReadingAnalysisCard
                words={analysis.words}
                characters={analysis.characters}
                sentences={analysis.sentences}
                readingTime={analysis.readingTime}
                type={analysis.type}
                text={selectedText}
                onSummarize={
                    async () => {
                    // if (!selectedText.trim()) {
                    //     alert("No text selected!");
                    //     return;
                    // }

                    await summarize(selectedText);
                }}
                summarizing={summarizing}
            />

            {analysis.type==="word"&&(<FeaturePanel
                type={analysis.type}
                selectedText={selectedText}
            />)}
            {/* <ActionButtons
                text={selectedText}
                onSummarize={handleSummarize}
                summarizing={summarizing}
            /> */}


            {summarizing && (
                <div className="flex rounded-xl border p-4 text-sm opacity-70">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#434343"><path d="M349.5-610.29q10.5-10.29 10.5-25.5t-10.29-25.71q-10.29-10.5-25.5-10.5t-25.71 10.29q-10.5 10.29-10.5 25.5t10.29 25.71q10.29 10.5 25.5 10.5t25.71-10.29Zm0 156q10.5-10.29 10.5-25.5t-10.29-25.71q-10.29-10.5-25.5-10.5t-25.71 10.29q-10.5 10.29-10.5 25.5t10.29 25.71q10.29 10.5 25.5 10.5t25.71-10.29Zm0 156q10.5-10.29 10.5-25.5t-10.29-25.71q-10.29-10.5-25.5-10.5t-25.71 10.29q-10.5 10.29-10.5 25.5t10.29 25.71q10.29 10.5 25.5 10.5t25.71-10.29ZM216-144q-29.7 0-50.85-21.15Q144-186.3 144-216v-528q0-29.7 21.15-50.85Q186.3-816 216-816h408l192 192v408q0 29.7-21.15 50.85Q773.7-144 744-144H216Zm0-72h528v-360H576v-168H216v528Zm0-528v156-156 528-528Z"/></svg>
                    Preparing summary...
                </div>
            )}

            {summaryError && (
                <div className="text-red-600 rounded-xl border p-4 text-sm">
                    <svg xmlns="http://www.w3.org/2000/svg" height="20px" viewBox="0 -960 960 960" width="20px" fill="#EA3323"><path d="M505.5-298.29q10.5-10.29 10.5-25.5t-10.29-25.71q-10.29-10.5-25.5-10.5t-25.71 10.29q-10.5 10.29-10.5 25.5t10.29 25.71q10.29 10.5 25.5 10.5t25.71-10.29ZM444-432h72v-240h-72v240Zm36.28 336Q401-96 331-126t-122.5-82.5Q156-261 126-330.96t-30-149.5Q96-560 126-629.5q30-69.5 82.5-122T330.96-834q69.96-30 149.5-30t149.04 30q69.5 30 122 82.5T834-629.28q30 69.73 30 149Q864-401 834-331t-82.5 122.5Q699-156 629.28-126q-69.73 30-149 30Zm-.28-72q130 0 221-91t91-221q0-130-91-221t-221-91q-130 0-221 91t-91 221q0 130 91 221t221 91Zm0-312Z"/></svg>
                    {summaryError}
                </div>
            )}

            {summaryResult && (
                <SummaryCard result={summaryResult} />
            )}


            <TranslationPanel
                text={selectedText}
                pageLanguage={pageLanguage}
            />
            <HistoryCard
                history={history}
                onWordClick={(word) => setSelectedText(word)}
                onRemove={remove}
                onClear={clear}
                isSaved={isSaved}
                onToggleSave={toggle}
            />

            <SavedWordsCard
                savedWords={savedWords}
                onWordClick={(word) => setSelectedText(word)}
                onRemove={removeSavedWord}
            />
        </main>
    );
}