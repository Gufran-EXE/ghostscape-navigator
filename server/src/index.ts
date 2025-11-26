import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import fetchPageRoute from './routes/fetch-page.js';
import analyzePageRoute from './routes/analyze-page.js';
import { initializeAI } from './services/ai.js';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3001;

// Initialize AI service and check for API key
const aiInitialized = initializeAI();

// CORS configuration to allow frontend requests
app.use(cors());
app.use(express.json());

// Register new API routes
app.use('/api/fetch-page', fetchPageRoute);
app.use('/api/analyze-page', analyzePageRoute);

app.listen(PORT, () => {
  console.log(`👻 Ghostscape server haunting port ${PORT}`);
  if (aiInitialized) {
    console.log('🤖 AI features enabled with OpenAI API');
  } else {
    console.log('⚠️  AI features running in fallback mode (no API key)');
  }
});
