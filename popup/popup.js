const btn = document.getElementById("analyze-btn");

btn.addEventListener("click", () => {
    chrome.tabs.query({ active: true, currentWindow: true }, (tabs) => {
        if (!tabs || tabs.length === 0) {
            console.log("No active tab found");
            return;
        }
        const tabId = tabs[0].id;
        chrome.tabs.sendMessage(
            tabId,
            { message: "btn-clicked" },
            (response) => {
                if (chrome.runtime.lastError) {
                    console.log(
                        "SendMessage error:",
                        chrome.runtime.lastError.message,
                    );
                    return;
                }
                if (response?.message === "beep, tarqal tarqal") {
                    console.log("Yep, the content script got it!");
                } else {
                    console.log(
                        "No response from content script. Did it load?",
                    );
                }
            },
        );
    });
});
