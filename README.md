# AutoJourney AI Travel Planner 🌍🤖

AutoJourney is a production-ready Web App prototype representing an autonomous AI travel agent. It parses natural language trip requests, fetches flights/hotels, and builds a comprehensive step-by-step adaptive travel itinerary.

## 🚀 Tech Stack

- **Frontend:** React, Tailwind CSS, Vite
- **Backend:** Node.js, Express
- **AI Processing:** Google Gemini API (`@google/genai`)
- **Third-Party APIs (Mocked/Integrated):** Amadeus (Flights), OpenWeatherMap (Weather), Google Maps (Geocoding/Places)

## 📁 Repository Structure

- `/server.ts` - Main Express server (The backend). It houses API routes for trip-parsing, generation, and updates.
- `/src/lib/agent.ts` - Client-side fetch wrappers to interact with our local Express endpoints. 
- `/src/components/` - React UI components (Dashboard, Timeline, Chat Assistant).
- `/.env.example` - Template for necessary environment variables.

## ⚙️ How to Run Locally

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Variables:**
   Create a `.env` file based on `.env.example`:
   ```bash
   cp .env.example .env
   ```
   Add your `GEMINI_API_KEY` (required). Other keys are mocked in this prototype but ready to be swapped with live API credentials.

3. **Start the Development Server (Full-Stack):**
   ```bash
   npm run dev
   ```
   This will start the Node.js Express server using `tsx`, which also serves the Vite frontend on `http://localhost:3000`.

## 🧠 AI Prompts & Integration Logic

The backend uses multi-step LLM processing:

1. **`POST /api/parse-trip`**: Uses strict JSON schema enforcement to parse user commands into `{ destination, duration, budget, style }`.
2. **`GET /api/flights` & `GET /api/hotels`**: Reaches out to Amadeus/Hotel APIs to find logistics within budget.
3. **`POST /api/generate-itinerary`**: Reads parsed constraints + flight data to build an explainable itinerary JSON.
4. **`POST /api/update-itinerary`**: The specific "Adaptive Replanner" agent. When a user tells the agent "My flight is delayed" or "It's raining", it diff-updates the itinerary and creates a clear "Reason for Change".

## ✨ Extensibility 

To move this from a prototype to a full startup product:
- Swap the mock arrays in `server.ts` with Amadeus SDK / REST calls.
- Integrate a database (e.g. MongoDB/Firebase) to save states permanently for logged-in users.
