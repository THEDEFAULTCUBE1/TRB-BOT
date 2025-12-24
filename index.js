const { Client, GatewayIntentBits } = require('discord.js');
const express = require('express');

const DISCORD_TOKEN = "MTQ1MzQzMjE2Mzk5NDE3NzYxNg.Grw7EL.8Efm5YbM9_OrpqarwLpb_lYegtKWKG-hISMK1A";
const CHANNEL_ID = "1453436721801855073";

let lastMessage = ""; // store latest message

// Discord bot
const client = new Client({
    intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent]
});

client.on('ready', () => {
    console.log("Discord bot is ready!");
});

client.on('messageCreate', msg => {
    if (msg.channel.id !== CHANNEL_ID) return; // only listen to specific channel
    if (msg.author.bot) return; // ignore bot messages
    lastMessage = msg.content; // save the message
    console.log("New message:", lastMessage);
});

client.login(DISCORD_TOKEN);

// Express HTTP server to send latest message to Roblox
const app = express();

app.get('/latest-message', (req, res) => {
    res.json({ message: lastMessage });
});

app.listen(3000, () => console.log("HTTP server running on port 3000"));