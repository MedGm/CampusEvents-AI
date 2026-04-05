export type AssistantFeature = 'search' | 'recommendations' | 'planning' | 'qa';

export interface LLMResult {
  id: string;
  userId: string;
  feature: AssistantFeature;
  inputText: string; // JSON-encoded cache key payload
  outputText: string; // raw JSON response from LLM
  createdAt: string; // ISO 8601
}

// Parsed output types per feature
export interface SearchResult {
  results: Array<{ eventId: string; reason: string }>;
}

export interface RecommendationsResult {
  recommendations: Array<{ eventId: string; reason: string }>;
}

export interface PlanningResult {
  plan: Array<{ eventId: string; suggestedSlot: string; reason: string }>;
  notes: string;
}

export interface QAResult {
  answer: string;
  relevantEventIds: string[];
}
