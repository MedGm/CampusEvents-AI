const API_URL = process.env.EXPO_PUBLIC_LLM_API_URL ?? 'https://api.openai.com/v1/chat/completions';
const MODEL = process.env.EXPO_PUBLIC_LLM_MODEL ?? 'gpt-4o-mini';
// Note: EXPO_PUBLIC_ prefix exposes vars to the client bundle.
// For the API key, use a proxy or accept that it's client-side (per assignment scope).
const API_KEY = process.env.EXPO_PUBLIC_LLM_API_KEY ?? '';

export interface LLMMessage {
  role: 'system' | 'user' | 'assistant';
  content: string;
}

export interface LLMCallResult {
  text: string;
}

export async function callLLM(messages: LLMMessage[]): Promise<LLMCallResult> {
  if (!API_KEY) {
    throw new Error('LLM API key not configured. Set EXPO_PUBLIC_LLM_API_KEY in .env');
  }

  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${API_KEY}`,
    },
    body: JSON.stringify({
      model: MODEL,
      messages,
      temperature: 0.2,
    }),
  });

  if (!response.ok) {
    const body = await response.text();
    throw new Error(`LLM API error ${response.status}: ${body}`);
  }

  const data = await response.json();
  const text: string = data?.choices?.[0]?.message?.content ?? '';
  if (!text) throw new Error('LLM returned empty response');

  return { text };
}

export function parseJSON<T>(text: string): T {
  // Strip markdown code fences if the model wraps response
  const cleaned = text.replace(/^```(?:json)?\n?/i, '').replace(/\n?```$/i, '').trim();
  return JSON.parse(cleaned) as T;
}
