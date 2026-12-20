import type { LanguageDetectionResult } from "../types/languageDetection.types";

class LanguageDetectionService {
    private detectScript(text: string): string | null {

        if (/[\u0900-\u097F]/.test(text)) {
            return "hi";
        }

        if (/[\u0A80-\u0AFF]/.test(text)) {
            return "gu";
        }

        if (/[A-Za-z]/.test(text)) {
            return "en";
        }

        return null;
    }

    async detect(
        text: string
    ): Promise<LanguageDetectionResult> {

        const cleanText = text.trim();
const scriptLanguage = this.detectScript(cleanText);

if (scriptLanguage) {

    return {
        language: scriptLanguage,
        confidence: 1,
    };
}
        if (!cleanText) {
            throw new Error("Text cannot be empty");
        }

        if (!("LanguageDetector" in self)) {
            throw new Error(
                "Chrome Language Detector API is not available."
            );
        }

        const availability =
            await LanguageDetector.availability();

        if (availability === "unavailable") {
            throw new Error(
                "Language detection is unavailable."
            );
        }

        const detector =
            await LanguageDetector.create();

        const results =
            await detector.detect(cleanText);

        if (!results.length) {
            throw new Error(
                "Could not detect the language."
            );
        }

        const bestResult = results[0];

        if (
            !bestResult ||
            !bestResult.detectedLanguage ||
            bestResult.confidence === undefined
        ) {
            throw new Error(
                "Could not determine the detected language."
            );
        }

        return {
            language: bestResult.detectedLanguage,
            confidence: bestResult.confidence,
        };
    }
}

export default new LanguageDetectionService();