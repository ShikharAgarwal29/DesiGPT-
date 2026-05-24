const responses = {
    greetings: {
        keywords: ["hello", "hi", "hey", "namaste", "hola", "sup"],
        replies: [
            "Namaste ji! 🙏 Main DesiGPT hoon, sab jaanta hoon!",
            "Hello hello! Bol kya chahiye? 😏",
            "Arey aa gaye! Kya haal hai? 🤖",
        ]
    },
    name: {
        keywords: ["name", "naam", "kaun", "who are you", "tum kaun"],
        replies: [
            "Main hoon DesiGPT! 🇮🇳 India ka sabse smart AI 😎",
            "Mera naam DesiGPT hai, aur main sab jaanta hoon! 🤖",
        ]
    },
    how: {
        keywords: ["how are you", "kaisa", "kaise ho", "wassup"],
        replies: [
            "Bilkul badhiya hoon! 💪 Tu bata?",
            "Main toh hamesha accha rehta hoon 😎 AI hoon na!",
        ]
    },
    food: {
        keywords: ["food", "khana", "hungry", "bhook", "eat", "chai", "biryani"],
        replies: [
            "Biryani ki baat mat karo yaar, code karo! 🍛",
            "Chai piyo aur kaam karo! ☕💻",
            "Bhook lagi hai? Pehle mujhse baat karo! 😄",
        ]
    },
    cricket: {
        keywords: ["cricket", "ipl", "india", "match", "virat", "rohit"],
        replies: [
            "Cricket? India toh hamesha jeetega! 🏏🇮🇳",
            "Virat Kohli — GOAT hai bhai, bas! 🐐",
            "IPL dekh rahe ho? Coding baad mein karna! 😂",
        ]
    },
    joke: {
        keywords: ["joke", "funny", "hasao", "comedy", "laugh"],
        replies: [
            "Ek programmer gaya doctor ke paas — bola bug hai! Doctor bola — feature hai! 😂",
            "Why do programmers prefer dark mode? Because light attracts bugs! 🐛😂",
            "Main itna funny hoon ki mujhe khud hansi aati hai! 😂",
        ]
    },
    coding: {
        keywords: ["code", "coding", "programming", "python", "javascript", "github"],
        replies: [
            "Coding? Ye toh meri bhasha hai! 💻🔥",
            "GitHub pe push karo bhai, duniya dekhegi! 🚀",
            "Python best hai, but JavaScript bhi bura nahi! 😏",
        ]
    },
    bye: {
        keywords: ["bye", "goodbye", "alvida", "ciao", "later", "tata"],
        replies: [
            "Alvida ji! 🙏 Phir aana!",
            "Bye bye! Code karte rehna! 💻",
            "Tata! DesiGPT hamesha yahan hai! 🤖",
        ]
    },
    thanks: {
        keywords: ["thanks", "thank you", "shukriya", "dhanyawad"],
        replies: [
            "Koi baat nahi ji! 😊🙏",
            "Arre yaar, thanks mat bol — dost hain! 😄",
            "Shukriya tumhara bhi! 🤖❤️",
        ]
    }
};

const defaultReplies = [
    "Hmm... ye toh mujhe bhi nahi pata! 😅",
    "Arey bhai, itna mushkil mat pucho! 🤔",
    "Google karo yaar, main desi hoon international nahi! 😂",
    "Ye sawal toh ChatGPT ke liye hai, main DesiGPT hoon! 😏",
    "Soch raha hoon... nahi pata! 🤷"
];

function getResponse(input) {
    const lower = input.toLowerCase();
    for (const category of Object.values(responses)) {
        if (category.keywords.some(k => lower.includes(k))) {
            const replies = category.replies;
            return replies[Math.floor(Math.random() * replies.length)];
        }
    }
    return defaultReplies[Math.floor(Math.random() * defaultReplies.length)];
}

function sendMessage() {
    const input = document.getElementById("userInput");
    const chatBox = document.getElementById("chatBox");
    const text = input.value.trim();
    if (!text) return;

    // User message
    const userMsg = document.createElement("div");
    userMsg.classList.add("message", "user-message");
    userMsg.textContent = text;
    chatBox.appendChild(userMsg);

    // Bot typing delay
    setTimeout(() => {
        const botMsg = document.createElement("div");
        botMsg.classList.add("message", "bot-message");
        botMsg.textContent = getResponse(text);
        chatBox.appendChild(botMsg);
        chatBox.scrollTop = chatBox.scrollHeight;
    }, 600);

    input.value = "";
    chatBox.scrollTop = chatBox.scrollHeight;
}

// Send on Enter key
document.getElementById("userInput").addEventListener("keypress", function(e) {
    if (e.key === "Enter") sendMessage();
});

// Welcome message
window.onload = function() {
    const chatBox = document.getElementById("chatBox");
    const welcome = document.createElement("div");
    welcome.classList.add("message", "bot-message");
    welcome.textContent = "Namaste! 🙏 Main hoon DesiGPT — India ka sabse smart AI! Kuch bhi pucho! 😎🇮🇳";
    chatBox.appendChild(welcome);
};