import { getTextType } from "../utils/textType";

class TextAnalyzerService {

    analyze(text: string) {

        const cleanText = text.trim();

        const words = cleanText
            .split(/\s+/)
            .filter(Boolean);

        const sentences = cleanText
            .split(/[.!?]+/)
            .map(sentence => sentence.trim())
            .filter(Boolean);

        return {
            original: text,
            clean: cleanText,
            type: getTextType(cleanText),

            words: words.length,

            characters: cleanText.length,

            sentences: sentences.length,

            readingTime: Math.max(
                1,
                Math.ceil(words.length / 3)
            ),
        };
    }
}

export default new TextAnalyzerService();