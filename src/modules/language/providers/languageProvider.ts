import type { LanguageTask } from "../types/languageTask";
import type { LanguageResult } from "../types/languageResult";

export interface LanguageProvider {

    run(
        text: string,
        task: LanguageTask
    ): Promise<LanguageResult>;

}