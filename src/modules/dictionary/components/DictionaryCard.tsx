import type { DictionaryEntry } from "../types/dictionary.types";

type Props = {
    entry: DictionaryEntry;
};

export default function DictionaryCard({ entry }: Props) {

    const hasSynonyms = entry.synonyms.length > 0;
    const hasAntonyms = entry.antonyms.length > 0;
    const hasExample = Boolean(entry.example?.trim());
    const hasPartOfSpeech = Boolean(entry.partOfSpeech?.trim());

    return (
        <div className="space-y-4 rounded-xl border p-4">

            {/* Word Header */}
            <div className="flex items-start justify-between">

                <div>

                    <div className="flex items-center">

                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            height="24"
                            viewBox="0 -960 960 960"
                            width="24"
                            fill="currentColor"
                        >
                            <path d="M168-394h42l22-62h99l22 62h43l-92-244h-44l-92 244Zm77-97 36-102h2l36 102h-74Zm319-87v-76q31-10 64-14.5t68-4.5q23 0 46.5 2.5T792-663v74q-30-7-53-10t-43-3q-34 0-67 6t-65 18Zm0 236v-76q28-9 60-14.5t72-5.5q27 0 50.5 3t45.5 8v74q-30-7-53-10t-43-3q-34 0-67 6t-65 18Zm0-118v-76q32-10 65.5-15t66.5-5q27 0 50.5 3t45.5 8v74q-26-7-49.5-10t-46.5-3q-32 0-64.5 6T564-460ZM264-288q47 0 92 12t88 30v-454q-42-22-87-33t-93-11q-37 0-73.5 6.5T120-716v452q35-13 71-18.5t73-5.5Zm252 42q43-20 88-31t92-11q37 0 73.5 4.5T840-264v-452q-35-13-71-20.5t-73-7.5q-48 0-93 11t-87 33v454Zm-36 102q-49-32-103-52t-113-20q-38 0-76 7.5T115-186q-24 10-45.5-3.5T48-229v-503q0-14 7.5-26T76-776q45-20 92-30t96-10q57 0 111.5 13.5T480-762q51-26 105-40t111-14q49 0 96 10t92 30q13 6 21 18t8 26v503q0 25-15.5 40t-32.5 7q-40-18-82.5-26t-86.5-8q-59 0-113 20t-103 52ZM282-495Z"
                            />
                        </svg>

                        <h3 className="ml-2 text-lg font-bold">
                            {entry.word}
                        </h3>

                    </div>

                    {hasPartOfSpeech && (
                        <span className="ml-8 text-sm italic opacity-70">
                            {entry.partOfSpeech}
                        </span>
                    )}

                </div>

            </div>

            {/* Meaning */}
            <div>

                <h4 className="mb-1 font-semibold">
                    Meaning
                </h4>

                <p className="text-sm leading-6">
                    {entry.meaning}
                </p>

            </div>

            {/* Example */}
            {hasExample && (
                <div>

                    <h4 className="mb-1 font-semibold">
                        Example
                    </h4>

                    <p className="rounded-lg border p-2 text-sm italic">
                        "{entry.example}"
                    </p>

                </div>
            )}

            {/* Synonyms */}
            {hasSynonyms && (
                <div>

                    <h4 className="mb-1 font-semibold">
                        Synonyms
                    </h4>

                    <div className="flex flex-wrap gap-2">

                        {entry.synonyms.map((word) => (
                            <span
                                key={word}
                                className="rounded-full border px-2 py-1 text-xs"
                            >
                                {word}
                            </span>
                        ))}

                    </div>

                </div>
            )}

            {/* Antonyms */}
            {hasAntonyms && (
                <div>

                    <h4 className="mb-1 font-semibold">
                        Antonyms
                    </h4>

                    <div className="flex flex-wrap gap-2">

                        {entry.antonyms.map((word) => (
                            <span
                                key={word}
                                className="rounded-full border px-2 py-1 text-xs"
                            >
                                {word}
                            </span>
                        ))}

                    </div>

                </div>
            )}

        </div>
    );
}