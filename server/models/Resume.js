import mongoose from 'mongoose';

const ResumeSchema = new mongoose.Schema({
  fileName: { type: String, required: true },
  extractedText: { type: String, required: true },
  jobDescription: { type: String },
  analysisResult: {
    atsScore: { type: Number, required: true },
    matchedSkills: [{ type: String }],
    missingSkills: [{ type: String }],
    suggestedImprovements: [{ type: String }],
    jobSuitabilityVerdict: { type: String }
  },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model('Resume', ResumeSchema);