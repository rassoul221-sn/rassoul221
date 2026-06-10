# Project Architecture

This is a small Vite React application with a Netlify Function for AI inference.

## Key Directories

- `src/` contains the browser UI.
- `src/App.tsx` owns the prompt console, client-side request state, and chat rendering.
- `src/styles.css` contains Tailwind CSS v4 imports, theme fonts, and shared scrollbar styling.
- `netlify/functions/` contains server-side API endpoints.
- `netlify/functions/chat.mts` handles `POST /api/chat` and calls Gemini through Netlify AI Gateway.

## Coding Conventions

- Keep Gemini and other provider credentials server-side only.
- Prefer React state and typed request/response objects for UI behavior.
- Use Tailwind utility classes for component styling and keep global CSS limited to shared theme primitives.
- Do not add persistent storage unless a future request requires it. If persistence is needed, use Netlify platform primitives rather than local files or in-memory storage.

## Non-Obvious Decisions

The user supplied a Google AI Studio-style HTML and CSS snippet rather than a complete repository. The app was implemented as a minimal Vite React project that preserves the provided font/theme setup and banner image while adding a functional Netlify-hosted Gemini endpoint.
