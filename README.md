# Google AI Studio Netlify App

This project is a Vite and React app adapted from a Google AI Studio export. It provides a polished prompt console backed by a Netlify Function that sends requests to Gemini through Netlify AI Gateway.

## Key Technologies

- React 19 with TypeScript for the browser application
- Vite for local development and production builds
- Tailwind CSS v4 for styling
- Netlify Functions for the server-side `/api/chat` endpoint
- `@google/genai` for Gemini model requests

## Run Locally

Prerequisite: Node.js 22 or newer.

1. Install dependencies:
   ```bash
   npm install
   ```
2. Run the app:
   ```bash
   npm run dev
   ```

For deployed Netlify usage, Gemini requests are handled server-side through Netlify AI Gateway. If running outside that environment, configure the Gemini environment variables expected by `@google/genai`.
