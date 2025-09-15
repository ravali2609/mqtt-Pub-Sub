export function generateReply(message: string,): string {
  const lower = message.toLowerCase();

  if (lower.includes('hello')) {
    return 'Hi! How can I help you?';
  } else if (lower.includes('help')) {
    return 'I am here to assist you. What do you need?';
  } else if (lower.includes('bye')) {
    return 'Goodbye! Have a great day!';
  }

  return "Sorry, I don't understand what you're trying to say.";
}

// import { OpenAI } from 'openai';
// import dotenv from 'dotenv';

// dotenv.config();

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// export async function generateReply(message: string): Promise<string> {
//   try {
//     const chatCompletion = await openai.chat.completions.create({
//       model: 'gpt-3.5-turbo',
//       messages: [
//         { role: 'system', content: 'You are a helpful chatbot.' },
//         { role: 'user', content: message },
//       ],
//     });

//     return chatCompletion.choices[0].message.content || 'Sorry, no reply.';
//   } catch (error) {
//     console.error('OpenAI Error:', error);
//     return 'Sorry, there was an error while processing your request. Please try again later.';
//   }
// }
