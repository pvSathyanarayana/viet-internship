import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { GoogleGenAI } from '@google/genai';

dotenv.config();

const app = express();

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY
});

app.use(cors());
app.use(express.json());

app.post('/api/ask', async (req, res) => {
  const { question } = req.body;

  if (!question || !question.trim()) {
    return res.status(400).json({
      error: 'Please enter a question.'
    });
  }

  for (let attempt = 1; attempt <= 3; attempt++) {
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-3.8-flash',
        contents: `Answer simply and briefly in 3 sentences:
        ${question}`,
        config: {
          maxOutputTokens: 100
        }
      });

      return res.json({
        answer: response.text
      });

    } catch (error) {
      console.error('Gemini error:', error);

      const status = Number(error.status || error.code);

      if (status !== 503 || attempt === 3) {
        return res.status(500).json({
          error: 'Gemini is temporarily unavailable. Please try again.'
        });
      }

      await new Promise(resolve =>
        setTimeout(resolve, attempt * 1500)
      );
    }
  }
});

app.listen(5000, () => {
  console.log('AI server running at http://localhost:5000');
});