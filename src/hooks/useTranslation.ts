import { useState } from "react";

import TranslationService from "../modules/language/services/translation.services";
import type {
    SupportedLanguage,
    TranslationResult,
} from "../modules/language/types/translation.types";

export default function useTranslation() {

    const [result, setResult] =
        useState<TranslationResult | null>(null);

    const [loading, setLoading] = useState(false);

    const [error, setError] = useState<string | null>(null);

    async function translate(
        text: string,
        sourceLanguage: SupportedLanguage,
        targetLanguage: SupportedLanguage
    ) {

        setLoading(true);
        setError(null);

        try {

            const response =
                await TranslationService.translate(
                    text,
                    sourceLanguage,
                    targetLanguage
                );

            setResult(response);

        } catch (err) {

            setError(
                err instanceof Error
                    ? err.message
                    : "Translation failed."
            );

        } finally {

            setLoading(false);

        }
    }

    function clear() {
        setResult(null);
        setError(null);
    }

    return {
        result,
        loading,
        error,
        translate,
        clear,
    };
}