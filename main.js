import { Client, GatewayIntentBits } from 'discord.js';
import http from 'node:http';

const port = process.env.PORT || 3000;
http.createServer((req, res) => {
  res.writeHead(200);
  res.end('OK');
}).listen(port);

const CHANNEL_ID = process.env.DISCORD_TOKEN;
const API_URL = 'https://store.novomc.fun/api/purchases';
const SECRET = process.env.PURCHASE_SECRET;

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

client.on('messageCreate', async (msg) => {
  if (msg.author.bot || msg.channelId !== CHANNEL_ID) return;
  const parts = msg.content.split('|').map((s) => s.trim());
  if (parts.length < 2) return;

  await fetch(API_URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'x-purchase-secret': SECRET },
    body: JSON.stringify({ buyer: parts[0], item: parts[1] }),
  });
});

console.log('Token present:', Boolean(process.env.DISCORD_TOKEN));
console.log('Token-like variables:', Object.keys(process.env).filter((k) => k.includes('TOKEN')));
client.login(process.env.DISCORD_TOKEN);