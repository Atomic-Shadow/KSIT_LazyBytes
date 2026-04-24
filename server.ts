import express from 'express';
import cors from 'cors';
import { createServer as createViteServer } from 'vite';
import { fileURLToPath } from 'url';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';

dotenv.config();

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(cors());
  app.use(express.json());

  const aiKey = process.env.GEMINI_API_KEY;
  console.log("GEMINI_API_KEY length:", aiKey ? aiKey.length : 'undefined', "Starts with:", aiKey ? aiKey.substring(0, 4) : 'N/A');
  const ai = aiKey ? new GoogleGenAI({ apiKey: aiKey }) : null;

  // --- External API Integrations (Mocked) ---
  // Note: Flights and hotel generation has been migrated to use Gemini directly via agent.ts.

  // --- AI Planning Engine ---
  // Note: Gemini API calls must be made from the frontend to work properly in AI Studio.

  // --- Vite Middleware (Development vs Production) ---

  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    // Production: serve static files
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();

