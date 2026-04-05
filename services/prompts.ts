import { LLMMessage } from './llm';
import { CompactEvent } from './serializers';

export function buildSearchPrompt(query: string, events: CompactEvent[]): LLMMessage[] {
  return [
    {
      role: 'system',
      content: `You are an event search assistant for a university campus app.
You receive a JSON catalog of events and a user query in natural language.
Return ONLY a JSON object matching this schema, no explanation:
{"results":[{"eventId":"<string>","reason":"<string, max 80 chars>"}]}
Only include events that are relevant to the query. If none match, return {"results":[]}.
Base your answer strictly on the provided catalog data.`,
    },
    {
      role: 'user',
      content: `Catalog:\n${JSON.stringify(events)}\n\nQuery: ${query}`,
    },
  ];
}

export function buildRecommendationsPrompt(
  events: CompactEvent[],
  favoriteEventIds: string[],
  registeredEventIds: string[]
): LLMMessage[] {
  return [
    {
      role: 'system',
      content: `You are a personalized event recommender for a university campus app.
You receive a catalog of upcoming events, the user's favorited event IDs, and their registered event IDs.
Return ONLY a JSON object matching this schema, no explanation:
{"recommendations":[{"eventId":"<string>","reason":"<string, max 80 chars>"}]}
Recommend up to 3 events the user has NOT yet registered for and has NOT yet favorited.
Base your answer strictly on the provided catalog data.`,
    },
    {
      role: 'user',
      content: `Catalog:\n${JSON.stringify(events)}\nFavorited IDs: ${JSON.stringify(favoriteEventIds)}\nRegistered IDs: ${JSON.stringify(registeredEventIds)}`,
    },
  ];
}

export function buildPlanningPrompt(
  events: CompactEvent[],
  constraints: string
): LLMMessage[] {
  return [
    {
      role: 'system',
      content: `You are a planning assistant for a university campus app.
You receive a list of upcoming events and user constraints in natural language.
Return ONLY a JSON object matching this schema, no explanation:
{"plan":[{"eventId":"<string>","suggestedSlot":"<ISO 8601>","reason":"<string, max 80 chars>"}],"notes":"<string, max 120 chars>"}
Avoid scheduling conflicts. Base your answer strictly on the provided catalog data.`,
    },
    {
      role: 'user',
      content: `Upcoming events:\n${JSON.stringify(events)}\n\nConstraints: ${constraints}`,
    },
  ];
}

export function buildQAPrompt(question: string, events: CompactEvent[]): LLMMessage[] {
  return [
    {
      role: 'system',
      content: `You are a campus events knowledge assistant.
You receive a JSON catalog of events and a user question.
Return ONLY a JSON object matching this schema, no explanation:
{"answer":"<string, max 300 chars>","relevantEventIds":["<string>"]}
Answer based strictly on the provided catalog. If unsure, say so in the answer field.`,
    },
    {
      role: 'user',
      content: `Catalog:\n${JSON.stringify(events)}\n\nQuestion: ${question}`,
    },
  ];
}
