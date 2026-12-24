import { Client, GatewayIntentBits } from 'discord.js';
import http from 'node:http';

const port = process.env.PORT || 3000;
const CHANNEL_ID = process.env.CHANNEL_ID;
let purchases = [];

http.createServer((req, res) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Content-Type', 'application/json');

  if (req.url === '/purchases' && req.method === 'GET') {
    res.writeHead(200);
    return res.end(JSON.stringify({ purchases }));
  }

  res.writeHead(200);
  res.end(JSON.stringify({ status: 'OK' }));
}).listen(port);

const client = new Client({
  intents: [GatewayIntentBits.Guilds, GatewayIntentBits.GuildMessages, GatewayIntentBits.MessageContent],
});

client.on('messageCreate', (msg) => {
  if (msg.author.bot || msg.channelId !== CHANNEL_ID) return;
  const parts = msg.content.split('|').map((s) => s.trim());
  if (parts.length < 2 || !parts[0] || !parts[1]) return;

  purchases.unshift({
    buyer: parts[0].slice(0, 32),
    item: parts[1].slice(0, 64),
    at: Date.now(),
  });
  purchases = purchases.slice(0, 15);
});

client.login(process.env.DISCORD_TOKEN);