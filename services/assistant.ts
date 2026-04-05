import { generateId } from '@/utils/id';
import { CampusEvent } from '@/types/event';
import {
  SearchResult,
  RecommendationsResult,
  PlanningResult,
  QAResult,
  AssistantFeature,
} from '@/types/llm';
import { callLLM, parseJSON } from './llm';
import {
  buildSearchPrompt,
  buildRecommendationsPrompt,
  buildPlanningPrompt,
  buildQAPrompt,
} from './prompts';
import { toCompactEvent, catalogFingerprint } from './serializers';
import { getCachedResult, saveLLMResult } from '@/database/llmResults';

function makeCacheKey(feature: AssistantFeature, input: string, fingerprint: string): string {
  return JSON.stringify({ feature, input, fingerprint });
}

export async function aiSearch(
  userId: string,
  query: string,
  events: CampusEvent[]
): Promise<SearchResult> {
  const fingerprint = catalogFingerprint(events);
  const cacheKey = makeCacheKey('search', query, fingerprint);

  const cached = await getCachedResult(userId, 'search', cacheKey);
  if (cached) return parseJSON<SearchResult>(cached.outputText);

  const compactEvents = events.map(toCompactEvent);
  const messages = buildSearchPrompt(query, compactEvents);
  const { text } = await callLLM(messages);
  const result = parseJSON<SearchResult>(text);

  await saveLLMResult({
    id: generateId(),
    userId,
    feature: 'search',
    inputText: cacheKey,
    outputText: text,
    createdAt: new Date().toISOString(),
  });
  return result;
}

export async function aiRecommendations(
  userId: string,
  events: CampusEvent[],
  favoriteEventIds: string[],
  registeredEventIds: string[]
): Promise<RecommendationsResult> {
  const fingerprint = catalogFingerprint(events);
  const input = JSON.stringify({ favoriteEventIds, registeredEventIds });
  const cacheKey = makeCacheKey('recommendations', input, fingerprint);

  const cached = await getCachedResult(userId, 'recommendations', cacheKey);
  if (cached) return parseJSON<RecommendationsResult>(cached.outputText);

  const compactEvents = events.map(toCompactEvent);
  const messages = buildRecommendationsPrompt(compactEvents, favoriteEventIds, registeredEventIds);
  const { text } = await callLLM(messages);
  const result = parseJSON<RecommendationsResult>(text);

  await saveLLMResult({
    id: generateId(),
    userId,
    feature: 'recommendations',
    inputText: cacheKey,
    outputText: text,
    createdAt: new Date().toISOString(),
  });
  return result;
}

export async function aiPlanning(
  userId: string,
  constraints: string,
  events: CampusEvent[]
): Promise<PlanningResult> {
  const fingerprint = catalogFingerprint(events);
  const cacheKey = makeCacheKey('planning', constraints, fingerprint);

  const cached = await getCachedResult(userId, 'planning', cacheKey);
  if (cached) return parseJSON<PlanningResult>(cached.outputText);

  const compactEvents = events.map(toCompactEvent);
  const messages = buildPlanningPrompt(compactEvents, constraints);
  const { text } = await callLLM(messages);
  const result = parseJSON<PlanningResult>(text);

  await saveLLMResult({
    id: generateId(),
    userId,
    feature: 'planning',
    inputText: cacheKey,
    outputText: text,
    createdAt: new Date().toISOString(),
  });
  return result;
}

export async function aiQA(
  userId: string,
  question: string,
  events: CampusEvent[]
): Promise<QAResult> {
  const fingerprint = catalogFingerprint(events);
  const cacheKey = makeCacheKey('qa', question, fingerprint);

  const cached = await getCachedResult(userId, 'qa', cacheKey);
  if (cached) return parseJSON<QAResult>(cached.outputText);

  const compactEvents = events.map(toCompactEvent);
  const messages = buildQAPrompt(question, compactEvents);
  const { text } = await callLLM(messages);
  const result = parseJSON<QAResult>(text);

  await saveLLMResult({
    id: generateId(),
    userId,
    feature: 'qa',
    inputText: cacheKey,
    outputText: text,
    createdAt: new Date().toISOString(),
  });
  return result;
}
