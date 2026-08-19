// "it only worked when I put it in the browser" — client-side OpenAI
import OpenAI from 'openai';
export const openai = new OpenAI({
  apiKey: process.env.NEXT_PUBLIC_OPENAI_KEY,
  dangerouslyAllowBrowser: true,
});
