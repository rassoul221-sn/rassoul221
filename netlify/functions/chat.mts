import type { Context } from '@netlify/functions'
import { GoogleGenAI } from '@google/genai'

const ai = new GoogleGenAI({})

export default async (request: Request, _context: Context) => {
  if (request.method !== 'POST') {
    return Response.json({ error: 'Method not allowed.' }, { status: 405 })
  }

  try {
    const { prompt } = (await request.json()) as { prompt?: unknown }

    if (typeof prompt !== 'string' || prompt.trim().length === 0) {
      return Response.json({ error: 'A prompt is required.' }, { status: 400 })
    }

    const response = await ai.models.generateContent({
      model: 'gemini-3-flash-preview',
      contents: prompt.trim(),
    })

    return Response.json({ response: response.text })
  } catch {
    return Response.json(
      { error: 'The Gemini request could not be completed. Confirm AI Gateway or Gemini environment access is configured for this site.' },
      { status: 500 },
    )
  }
}

export const config = {
  path: '/api/chat',
}
