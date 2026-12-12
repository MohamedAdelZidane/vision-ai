import OpenAI from 'openai';
import config from '../config.js';

const client = new OpenAI({ apiKey: config.openai.apiKey });

const SYSTEM_PROMPT = `You are a helpful assistant. Be concise and clear.`;

/**
 * Send a conversation and get a response.
 * @param {Array<{role: string, content: string}>} messages
 * @returns {Promise<{message: string, usage: object}>}
 */
export async function chat(messages) {
  const response = await client.chat.completions.create({
    model: config.openai.model,
    messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
  });

  const message = response.choices[0].message.content;
  const usage = response.usage;

  return { message, usage };
}

/**
 * Stream a conversation response.
 * @param {Array<{role: string, content: string}>} messages
 * @param {object} res - Express response object
 */
export async function chatStream(messages, res) {
  const stream = await client.chat.completions.create({
    model: config.openai.model,
    messages: [{ role: 'system', content: SYSTEM_PROMPT }, ...messages],
    stream: true,
  });

  res.setHeader('Content-Type', 'text/event-stream');
  res.setHeader('Cache-Control', 'no-cache');
  res.setHeader('Connection', 'keep-alive');

  for await (const chunk of stream) {
    const delta = chunk.choices[0]?.delta?.content || '';
    if (delta) {
      res.write(`data: ${JSON.stringify({ delta })}\n\n`);
    }
  }

  res.write('data: [DONE]\n\n');
  res.end();
}