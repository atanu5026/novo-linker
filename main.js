import { Client, GatewayIntentBits } from 'discord.js';

const CHANNEL_ID = '1585498811084701696';
const API_URL = 'https://store.novomc.fun/api/purchases';
const SECRET = 'novo_secret_123';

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

client.login('f0a492f051e83d7eaead6c1e271e29bb8bb5cf915d8101c808d1661aed80ee8d');