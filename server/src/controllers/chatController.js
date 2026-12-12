import { chat, chatStream } from '../services/openaiService.js';
import { chatSchema } from '../validators/chatValidator.js';

export async function handleChat(req, res, next) {
  try {
    const parsed = chatSchema.safeParse(req.body);

    if (!parsed.success) {
      return res.status(400).json({
        error: 'Validation failed',
        details: parsed.error.flatten(),
      });
    }

    const { messages, stream } = parsed.data;

    if (stream) {
      return await chatStream(messages, res);
    }

    const result = await chat(messages);
    res.json({ success: true, ...result });
  } catch (err) {
    next(err);
  }
}