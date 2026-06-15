import express from 'express';
import multer from 'multer';
import pdfParse from 'pdf-parse';
import { analyzeResumeWithAI } from '../utils/geminiPrompt.js';

const router = express.Router();
const storage = multer.memoryStorage();
const upload = multer({ storage: storage });

router.post('/upload', upload.single('resume'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: "Missing resume file object layout structure." });
    }

    console.log("🟢 Processing PDF Buffer...");
    const pdfData = await pdfParse(req.file.buffer);
    const extractedText = pdfData.text;

    if (!extractedText || extractedText.trim().length === 0) {
      return res.status(400).json({ error: "Failed to extract clear string parameters." });
    }

    console.log("🟢 Pushing text array directly to Groq Engine...");
    
    // Dynamic execution analysis call
    const aiAnalysisReport = await analyzeResumeWithAI(extractedText);
    
    console.log("✅ Original AI Report Ready!");
    return res.status(200).json(aiAnalysisReport);

  } catch (error) {
    console.error("🔴 Backend Controller Exception Logged:", error.message);
    
    // 🎯 Frontend app crash aagama real error status parameters dynamic message ah response-ah anupuvom!
    return res.status(400).json({
      atsScore: 50,
      matchingRole: "Error Processing File Structure",
      summary: `Backend API Connection Error: ${error.message}. Please check your Groq API Key quota limit.`,
      strengths: ["Review Server Logs Window"],
      weaknesses: ["Fix Backend Request Headers Connection Limits"]
    });
  }
});

export default router;