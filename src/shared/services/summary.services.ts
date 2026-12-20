import type { SummaryResult } from "../types/summary.types";
type SummarizerSession = {
    summarize(text: string): Promise<string>;
    destroy(): void;
};

type SummarizerConstructor = {
    availability(): Promise<string>;

    create(options?: {
        type?: "tl;dr" | "key-points" | "teaser";
        format?: "plain-text" | "markdown";
        length?: "short" | "medium" | "long";
    }): Promise<SummarizerSession>;
};

class SummarizationService {

    async summarize(
        text: string
    ): Promise<SummaryResult> {

        const cleanText = text.trim();

        if (!cleanText) {
            throw new Error("Text cannot be empty");
        }

        // Check whether the browser provides
        // the native Summarizer API.
        if (!("Summarizer" in globalThis)) {
            throw new Error(
                "Summarizer API is not supported in this browser."
            );
        }

        const SummarizerAPI =
            (globalThis as any).Summarizer as SummarizerConstructor;

        // Check model availability.
        const availability =
            await SummarizerAPI.availability();

        console.log(
            "🤖 Summarizer availability:",
            availability
        );

        if (availability === "unavailable") {
            throw new Error(
                "The summarization model is unavailable on this device."
            );
        }

        // Create the native browser summarizer.
        const summarizer =
            await SummarizerAPI.create({
                type: "tl;dr",
                format: "plain-text",
                length: "short",
            });

        try {

            const summary =
                await summarizer.summarize(cleanText);

            return {
                originalText: cleanText,
                summary,
            };

        } finally {

            // Always release the summarizer.
            summarizer.destroy();

        }
    }
}

export default new SummarizationService();