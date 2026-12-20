import { useState } from "react";

import SummarizationService from "../modules/summary/services/summary.services";
import type { SummaryResult } from "../modules/summary/types/summary.types";

export default function useSummarization() {

    const [result, setResult] =
        useState<SummaryResult | null>(null);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);

    async function summarize(text: string) {

        if (!text.trim()) {
            setError("Text cannot be empty.");
            return;
        }

        setLoading(true);
        setError(null);
        setResult(null);

        try {

            const response =
                await SummarizationService.summarize(text);

            setResult(response);

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Summarization failed."
            );

            setResult(null);

        } finally {

            setLoading(false);

        }
    }

    function clearSummary() {
        setResult(null);
        setError(null);
    }

    return {
        result,
        loading,
        error,
        summarize,
        clearSummary,
    };
}