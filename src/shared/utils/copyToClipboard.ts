export async function copyToClipboard(text: string) {
    if (!text) return false;

    try {
        await navigator.clipboard.writeText(text);
        return true;
    } catch (error) {
        console.error("Copy failed:", error);
        return false;
    }
}