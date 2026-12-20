type Props = {
    word: string;
    suggestion?: string;
    onSuggestionClick?: () => void;
};

export default function WordNotFound({
    // word,
    suggestion,
    onSuggestionClick,
}: Props) {


    return (
        <div className="rounded-lg border border-dashed p-4 text-center">
            {
                suggestion && (
                    <div className="mt-4 space-y-2">

                        <p className="text-sm">
                            Did you mean
                        </p>

                        <button
                            onClick={onSuggestionClick}
                            className="
                    rounded-lg
                    bg-blue-500
                    px-3
                    py-2
                    text-white
                "
                        >
                            {suggestion}
                        </button>

                    </div>
                )
            }


        </div>
    );
}