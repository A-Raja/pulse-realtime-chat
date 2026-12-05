const test = require('node:test');
const assert = require('node:assert/strict');
const { parseGrokCommand, moderateMessageWithGrok } = require('./grok_socketio_bot');

test('parseGrokCommand extracts /grok and @grok prompts', () => {
  assert.equal(parseGrokCommand('/grok explain websockets'), 'explain websockets');
  assert.equal(parseGrokCommand('Hey @grok summarize this'), 'Hey  summarize this'.trim());
  assert.equal(parseGrokCommand('normal chat message'), null);
});

test('moderateMessageWithGrok skips safely when XAI_API_KEY is unset', async () => {
  delete process.env.XAI_API_KEY;
  const res = await moderateMessageWithGrok('hello everyone');
  assert.equal(res.safe, true);
  assert.equal(res.reason, 'skipped');
});
