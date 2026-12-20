import type {
    SupportedLanguage,
    TranslationResult,
} from "../types/translation.types";

class TranslationService {

    async translate(
        text: string,
        sourceLanguage: SupportedLanguage,
        targetLanguage: SupportedLanguage
    ): Promise<TranslationResult> {

        const cleanText = text.trim();

        if (!cleanText) {
            throw new Error("Text cannot be empty");
        }

        if (sourceLanguage === targetLanguage) {
            return {
                originalText: cleanText,
                translatedText: cleanText,
                sourceLanguage,
                targetLanguage,
            };
        }

        if (!("Translator" in self)) {
            throw new Error(
                "Chrome Translator API is not available in this browser."
            );
        }

        const availability = await Translator.availability({
            sourceLanguage,
            targetLanguage,
        });

        if (availability === "unavailable") {
            throw new Error(
                `Translation from ${sourceLanguage} to ${targetLanguage} is unavailable.`
            );
        }

        const translator = await Translator.create({
            sourceLanguage,
            targetLanguage,
        });

        const translatedText = await translator.translate(cleanText);

        return {
            originalText: cleanText,
            translatedText,
            sourceLanguage,
            targetLanguage,
        };
    }
}

export default new TranslationService();