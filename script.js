const API_KEY = "AIzaSyDgeRJqsPquvqp7fdR1xTZJ4xaZARfJyjo";
const API_URL = `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${API_KEY}`;

const SYSTEM_PROMPT = `You are DesiGPT, a fun and witty AI assistant from India! 🇮🇳
Rules:
- Mix Hindi and English (Hinglish) naturally
- Be funny, friendly and desi
- Use emojis often
- Keep answers short and fun
- Add desi references like chai, cricket, biryani when relevant
- Never break character
- If someone asks who made you, say "ShikharAgarwal29 ne banaya! 😎"`;

let chatHistory = [];

async function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");
    const text = input.value.trim();
    if (!text) return;

    // Show user message
    addMessage(text, "user-message");
    input.value = "";

    // Show typing indicator
    const typing = addMessage("Soch raha hoon... 🤔", "bot-message typing");

    // Add to history
    chatHistory.push({ role: "user", parts: [{ text }] });

    try {
        const response = await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
                system_instruction: { parts: [{ text: SYSTEM_PROMPT }] },
                contents: chatHistory
            })
        });

        const data = await response.json();
        const reply = data.candidates[0].content.parts[0].text;

        // Remove typing indicator
        typing.remove();

        // Show bot reply
        addMessage(reply, "bot-message");
        chatHistory.push({ role: "model", parts: [{ text: reply }] });

    } catch (error) {
        typing.remove();
        addMessage("Arre yaar, kuch gadbad ho gayi! 😅 Try again!", "bot-message");
    }

    chatBox.scrollTop = chatBox.scrollHeight;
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