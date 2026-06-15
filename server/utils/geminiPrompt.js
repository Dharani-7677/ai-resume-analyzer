import pkg from 'groq-sdk';
const { Groq } = pkg;

const groq = new Groq({
  apiKey: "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"
});

export const analyzeResumeWithAI = async (resumeText) => {
  try {
    const cleanText = resumeText
      .replace(/[\u0000-\u001F\u007F-\u009F]/g, "") 
      .replace(/["]/g, "'")                        
      .substring(0, 3000); 

    const chatCompletion = await groq.chat.completions.create({
      messages: [
        {
          role: "system",
          content: "You are a helpful assistant. You must reply strictly in valid JSON format only."
        },
        {
          role: "user",
          content: `Analyze this resume content text and provide a strict, objective ATS evaluation report.
          Return a JSON object containing these exact fields: "atsScore" (a number between 45 and 95 based on resume quality), "matchingRole" (string), "summary" (string), "strengths" (array of strings), "weaknesses" (array of strings).

          Resume Content:
          ${cleanText}`
        }
      ],
      model: "llama-3.1-8b-instant", 
      response_format: { type: "json_object" },
      
      // 🎯 THE CORE CONSISTENCY FIX CODES!
      temperature: 0.0,  // <-- Creative limits total-ah close panni math-mathematical accurate data-va mathurom bro!
      seed: 42           // <-- Dynamic token sequence configuration patterns unique-ah lock panrom!
    });

    const responseText = chatCompletion.choices[0]?.message?.content || "{}";
    return JSON.parse(responseText.trim());

  } catch (error) {
    console.error("❌ Groq Client API Error Logs:", error.message);
    throw error; 
  }
};