import type { SummaryResult } from "../types/summary.types";

// type SummarizerSession = {
//     summarize(text: string): Promise<string>;
//     destroy(): void;
// };

// type SummarizerConstructor = {
//     availability(): Promise<string>;
//     create(options?: {
//         type?: "tl;dr" | "key-points" | "teaser";
//         format?: "plain-text" | "markdown";
//         length?: "short" | "medium" | "long";
//     }): Promise<SummarizerSession>;
// };
class SummarizationService {

    async summarize(
        text: string
    ): Promise<SummaryResult> {

        const cleanText = text.trim();

        if (!cleanText) {
            throw new Error("Text cannot be empty");
        }

        if (!("Summarizer" in globalThis)) {
            throw new Error(
                "The Summarizer API is not available in this browser."
            );
        }

        const availability =
            await (globalThis as any).Summarizer.availability();

        console.log("🤖 Summarizer availability:", availability);

        if (availability === "unavailable") {
            throw new Error(
                "The summarization model is unavailable on this device."
            );
        }

        const summarizer =
            await (globalThis as any).Summarizer.create();

        const summary =
            await summarizer.summarize(cleanText);

        summarizer.destroy();

        return {
            originalText: cleanText,
            summary,
        };
    }
}

export default new SummarizationService();