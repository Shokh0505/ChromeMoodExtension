chrome.runtime.onMessage.addListener((message, sender, sendResponse) => {
    if (message.message === "btn-clicked") {
        const nodes = document.querySelectorAll(
            "h3.yt-lockup-metadata-view-model__heading-reset",
        );
        const titles = [];

        for (let i = 0; i < Math.min(15, nodes.length); i++) {
            let text = nodes[i].textContent?.trim();
            if (text.includes("Mix") || text.includes("Mix -")) {
                text = text.replace("Mix", "").trim();
            }
            if (text) titles.push(text.slice(0, 60));
        }

        // Log for debugging and send titles back to the caller
        console.log("Mood Analyzer: collected titles", titles);
        sendResponse({ message: "beep, tarqal tarqal", titles });

        return true;
    }
});
