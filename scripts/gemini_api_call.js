import 'dotenv/config';
import { GoogleGenAI } from '@google/genai';

console.log('API KEY:', process.env.GEMINI_API_KEY); // This will help debug

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

export async function gemini_api_call(userQuery) {
  console.log('calling gemini with:', userQuery);
  
  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',  // Changed to match your friend's
      contents: userQuery
    });

    console.log('response:', response);
    return response.text;
    
  } catch (error) {
    console.error('Error details:', error);
    return `Error: ${error.message}`;
  }
}