const express = require("express");
const TelegramBot = require("node-telegram-bot-api");
const axios = require("axios");

const app = express();
app.use(express.json());

// Replace with your bot token
const TOKEN = "8376010545:AAFuQ4wXfMA-AqL9Aj1fBs2WCD3uTWJtfws";
const bot = new TelegramBot(TOKEN, { polling: true });

// === 1. Telegram Bot ===
bot.on("message", (msg) => {
  const chatId = msg.chat.id;

  if (msg.text === "/start") {
    bot.sendMessage(
      chatId,
      "Welcome 🚀\n\nClick below to open the mini-app",
      {
        reply_markup: {
          inline_keyboard: [
            [
              {
                text: "Open Mini App",
                web_app: { url: "https://your-ngrok-url.com" }, // will replace later
              },
            ],
          ],
        },
      }
    );
  } else {
    bot.sendMessage(chatId, "Type /start to open the mini app.");
  }
});

// === 2. Mini-App (Express Server) ===
app.get("/", (req, res) => {
  res.send("<h1>Mini App is running 🎉</h1>");
});

// Start the server
const PORT = 3000;
app.listen(PORT, () => {
  console.log(`Mini App server running at http://localhost:${PORT}`);
});
// Store verified users (in-memory for now)
let verifiedUsers = [];

// Endpoint to verify user from Mini App
app.post("/verify", (req, res) => {
  const { telegramId, name } = req.body;

  if (!telegramId || !name) {
    return res.status(400).json({ error: "Missing telegramId or name" });
  }

  // Check if already verified
  if (verifiedUsers.find(u => u.telegramId === telegramId)) {
    return res.json({ message: "Already verified" });
  }

  // Add user to verified list
  verifiedUsers.push({ telegramId, name, joinedAt: new Date() });
  console.log("Verified Users:", verifiedUsers);

  res.json({ message: "User verified successfully!" });
});