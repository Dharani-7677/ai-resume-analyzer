import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import mongoose from 'mongoose'; // <-- Mongoose Import inline add pannunga
import resumeRoutes from './routes/resumeRoutes.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// MongoDB Local Connection Setup Engine
mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/resumeAnalyzer')
  .then(() => console.log("🍃 MongoDB Database Connected Successfully!"))
  .catch((err) => console.error("❌ MongoDB Connection Fail Error:", err));

// Routes Map Mapping Injection
app.use('/api/resumes', resumeRoutes);

app.get('/api/health', (req, res) => {
  res.status(200).json({ status: "UP", message: "Server running successfully!" });
});

app.listen(PORT, () => {
  console.log(`🚀 Server successfully running on http://localhost:${PORT}`);
});