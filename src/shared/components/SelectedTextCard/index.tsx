type Props = {
    text: string;
};

export default function SelectedTextCard({ text }: Props) {
    return (
        <div className="rounded-xl border p-4">
            <h2 className="mb-2 font-semibold">
                Selected Text
            </h2>

            <p className="text-sm leading-6 wrap-break-word">
                {text || "No text selected."}
            </p>
        </div>
    );
}