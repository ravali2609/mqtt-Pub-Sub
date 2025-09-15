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


// import axios from 'axios';
// import dotenv from 'dotenv';

// dotenv.config();

// export async function generateReply(message: string): Promise<string> {
//   try {
//     const response = await axios.post(
//       'https://api-inference.huggingface.co/models/facebook/blenderbot-400M-distill',
//       { inputs: message },
//       {
//         headers: {
//           Authorization: `Bearer ${process.env.HF_API_KEY}`,
//         },
//       }
//     );

//     // For debugging: print full response
//     console.log(' HuggingFace Response:', response.data);

//     // Return response depending on how the model replies
//     return response.data.generated_text || " I don't know what to say.";
//   } catch (err: any) {
//     console.error(' AI Error:', err.response?.statusText || err.message);
//     return " Sorry, AI failed to respond.";
//   }
// }
