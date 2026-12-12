import dotenv from 'dotenv';
dotenv.config();

const config = {
  port: process.env.PORT || 3000,
  openai: {
    apiKey: process.env.OPENAI_API_KEY,
    model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
  },
  cors: {
    origin: process.env.CLIENT_URL || 'http://localhost:5173',
  },
};

if (!config.openai.apiKey) {
  throw new Error('OPENAI_API_KEY is required');
}

export default config;