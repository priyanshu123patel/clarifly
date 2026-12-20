import { useEffect, useState } from "react";

import LanguageDetectionService from "../modules/language/services/languageDetection.services";
import type { LanguageDetectionResult } from "../modules/language/types/languageDetection.types";

export default function useLanguageDetection(
    text: string,
    pageLanguage: string | null
) {

    const [result, setResult] =
        useState<LanguageDetectionResult | null>(null);

    const [loading, setLoading] =
        useState(false);

    const [error, setError] =
        useState<string | null>(null);

    useEffect(() => {

        if (!text.trim()) {
            setResult(null);
            setError(null);
            setLoading(false);
            return;
        }

        let cancelled = false;

        async function detect() {

            setLoading(true);
            setError(null);

            /*
             * Use page language for supported languages.
             * This is especially useful for short selections.
             */
            if (
                pageLanguage === "hi" ||
                pageLanguage === "gu"
            ) {

                if (!cancelled) {
                    setResult({
                        language: pageLanguage,
                        confidence: 1,
                    });

                    setLoading(false);
                }

                return;
            }

            try {

                const response =
                    await LanguageDetectionService.detect(text);

                if (!cancelled) {
                    setResult(response);
                }

            } catch (err) {

                if (!cancelled) {

                    setError(
                        err instanceof Error
                            ? err.message
                            : "Language detection failed."
                    );

                    setResult(null);
                }

            } finally {

                if (!cancelled) {
                    setLoading(false);
                }

            }
        }

        detect();

        return () => {
            cancelled = true;
        };

    }, [text, pageLanguage]);

    return {
        result,
        loading,
        error,
    };
}