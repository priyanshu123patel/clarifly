import type { LanguageProvider } from "./languageProvider";
import type { LanguageTask } from "../types/languageTask";
import type { LanguageResult } from "../types/languageResult";

export class MockProvider
    implements LanguageProvider {


    async run(
        text: string,
        task: LanguageTask
    ): Promise<LanguageResult> {

        return {

            success: true,

            output: `Mock ${task}: ${text}`,

            processingTime: 0

        };

    }

}