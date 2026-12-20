// src/content/index.ts

console.log("🚀 Clarifly Content Script Loaded");

document.addEventListener("mouseup", () => {

    const selectedText =
        window.getSelection()?.toString().trim();

    if (!selectedText) {
        return;
    }

    const pageLanguage =
        document.documentElement.lang
            ?.trim()
            .toLowerCase()
            .split("-")[0] || null;

    chrome.storage.local.set(
        {
            selectedText,
            pageLanguage,
        },
        () => {

            console.log(
                "✅ Selected Text Saved:",
                selectedText
            );

            console.log(
                "🌐 Page Language:",
                pageLanguage
            );
        }
    );
});