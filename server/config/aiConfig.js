import { GoogleGenerativeAI } from '@google/generative-ai'; // <-- Inga 'Generative' nu full-ah mathirukom
import dotenv from 'dotenv';

dotenv.config();

const aiKey = process.env.GEMINI_API_KEY;

if (!aiKey) {
  console.error("❌ CRITICAL: GEMINI_API_KEY is missing in your .env file!");
}

// Correct class initialization format
const ai = new GoogleGenerativeAI(aiKey);

export default ai;