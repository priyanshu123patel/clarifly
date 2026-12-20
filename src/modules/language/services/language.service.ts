import { MockProvider } from "../providers/mockProvider";

class LanguageService {

    private provider =
        new MockProvider();

    async summarize(text: string) {

        return this.provider.run(
            text,
            "summary"
        );

    }

    async translate(text: string) {

        return this.provider.run(
            text,
            "translation"
        );

    }

    async explain(text: string) {

        return this.provider.run(
            text,
            "explanation"
        );

    }

}

export default new LanguageService();