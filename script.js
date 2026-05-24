const BACKEND_URL = "https://desi-gpt-backend.vercel.app/chat";

let chatHistory = [];

async function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");
    const text = input.value.trim();
    if (!text) return;

    addMessage(text, "user-message");
    input.value = "";

    const typing = addMessage("Soch raha hoon... 🤔", "bot-message typing");

    try {
        const response = await fetch(BACKEND_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                message: text,
                history: chatHistory
            })
        });

        const data = await response.json();
        typing.remove();
        addMessage(data.reply, "bot-message");
        chatHistory.push(
            { role: "user", parts: [{ text }] },
            { role: "model", parts: [{ text: data.reply }] }
        );

    } catch (error) {
        typing.remove();
        addMessage("Arre yaar, kuch gadbad ho gayi! 😅 Try again!", "bot-message");
    }
}

function addMessage(text, className) {
    const chatBox = document.getElementById("chatBox");
    const msg = document.createElement("div");
    msg.classList.add("message", ...className.split(" "));
    msg.textContent = text;
    chatBox.appendChild(msg);
    chatBox.scrollTop = chatBox.scrollHeight;
    return msg;
}

document.getElementById("userInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});

window.onload = function() {
    addMessage("Namaste! 🙏 Main hoon DesiGPT — India ka sabse smart AI! Kuch bhi pucho! 😎🇮🇳", "bot-message");
};