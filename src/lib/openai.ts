import OpenAI from 'openai';

const apiKey = process.env.OPENAI_API_KEY || 'mock-key-for-compilation';

if (!process.env.OPENAI_API_KEY) {
  console.warn('Warning: OPENAI_API_KEY is not defined in environment variables.');
}

export const openai = new OpenAI({
  apiKey,
  baseURL: 'https://openrouter.ai/api/v1',
  defaultHeaders: {
    'HTTP-Referer': 'http://localhost:3000',
    'X-Title': 'PassEduAI Support Chatbot',
  }
});
