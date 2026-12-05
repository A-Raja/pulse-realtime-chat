/**
 * grok_socketio_bot.js — Drop-In xAI Grok 4.3 Middleware for Socket.IO Rooms
 * Zero external runtime dependencies (uses Node 22 native fetch).
 */

const XAI_API_URL = 'https://api.x.ai/v1/chat/completions';
const DEFAULT_MODEL = process.env.XAI_MODEL || 'grok-4.3';

function parseGrokCommand(text = '') {
  const trimmed = String(text).trim();
  if (trimmed.toLowerCase().startsWith('/grok ')) {
    return trimmed.slice(6).trim();
  }
  if (/@grok\b/i.test(trimmed)) {
    return trimmed.replace(/@grok\b/gi, '').trim() || 'Hello!';
  }
  return null;
}

async function callGrok(messages, temperature = 0.3, responseFormat = null) {
  const apiKey = (process.env.XAI_API_KEY || '').trim();
  if (!apiKey) return null;

  const body = { model: DEFAULT_MODEL, messages, temperature };
  if (responseFormat) body.response_format = responseFormat;

  const resp = await fetch(XAI_API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify(body)
  });

  if (!resp.ok) {
    throw new Error(`xAI API HTTP ${resp.status}`);
  }
  const data = await resp.json();
  return data?.choices?.[0]?.message?.content?.trim() || null;
}

async function askGrokRoomAssistant(username, promptText, room = 'general') {
  if (!process.env.XAI_API_KEY) {
    return 'Set XAI_API_KEY in .env to enable live @grok responses.';
  }
  const reply = await callGrok([
    { role: 'system', content: 'You are a concise, helpful AI chat room assistant (<350 chars).' },
    { role: 'user', content: `Room #${room} | @${username}: ${promptText}` }
  ]);
  return (reply || 'No response generated.').slice(0, 400);
}

async function moderateMessageWithGrok(text) {
  if (!process.env.XAI_API_KEY || !text || text.length < 4) {
    return { safe: true, reason: 'skipped' };
  }
  try {
    const raw = await callGrok(
      [
        {
          role: 'system',
          content: 'Detect spam, phishing, or severe abuse. Return JSON: {"safe": true|false, "reason": "..."}'
        },
        { role: 'user', content: text.slice(0, 500) }
      ],
      0.0,
      { type: 'json_object' }
    );
    const parsed = JSON.parse(raw || '{}');
    return { safe: parsed.safe !== false, reason: String(parsed.reason || 'ok') };
  } catch {
    return { safe: true, reason: 'fail-open' };
  }
}

module.exports = { parseGrokCommand, askGrokRoomAssistant, moderateMessageWithGrok };
