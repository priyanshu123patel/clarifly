export type SupportedLanguage =
    | "en"
    | "hi"
    | "gu";

export const SUPPORTED_LANGUAGES: {
    code: SupportedLanguage;
    name: string;
}[] = [
    {
        code: "en",
        name: "English",
    },
    {
        code: "hi",
        name: "Hindi",
    },
    {
        code: "gu",
        name: "Gujarati",
    },
];

export type TranslationResult = {
    originalText: string;
    translatedText: string;
    sourceLanguage: SupportedLanguage;
    targetLanguage: SupportedLanguage;
};