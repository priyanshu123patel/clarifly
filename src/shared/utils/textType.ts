export type TextType =
    | "word"
    | "sentence"
    | "paragraph";

export function getTextType(text: string): TextType {

    const words = text
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    if (words.length === 1)
        return "word";

    if (words.length <= 15)
        return "sentence";

    return "paragraph";
}