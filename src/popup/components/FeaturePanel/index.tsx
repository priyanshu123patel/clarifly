import { useEffect, useState } from "react";

import DictionaryService from "../../../modules/dictionary/services/dictionary.service";
import DictionaryCard from "../../../modules/dictionary/components/DictionaryCard";
import WordNotFound from "../../../modules/dictionary/components/WordNotFound";
import type { DictionarySearchResult } from "../../../modules/dictionary/types/searchResult";

type Props = {
    type: "word" | "sentence" | "paragraph";
    selectedText: string;
};

export default function FeaturePanel({
    selectedText,
}: Props) {

    const [result, setResult] = useState<DictionarySearchResult | null>(null);

    useEffect(() => {

        if (!selectedText.trim()) {
            setResult(null);
            return;
        }

        async function search() {

            const response = await DictionaryService.find(selectedText);

            setResult(response);

        }

        search();

    }, [selectedText]);

    if (!result) {
        return null;
    }

    if (result.found) {
        return <DictionaryCard entry={result.entry} />;
    }

    return (
        <WordNotFound
            word={selectedText}
            suggestion={result.suggestion?.word}
        />
    );
}