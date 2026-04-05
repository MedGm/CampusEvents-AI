import { useState, useCallback } from 'react';
import { CampusEvent } from '@/types/event';
import {
  SearchResult,
  RecommendationsResult,
  PlanningResult,
  QAResult,
} from '@/types/llm';
import {
  aiSearch,
  aiRecommendations,
  aiPlanning,
  aiQA,
} from '@/services/assistant';

type AIState<T> = { loading: boolean; error: string | null; result: T | null };

function initialState<T>(): AIState<T> {
  return { loading: false, error: null, result: null };
}

export function useAISearch(userId: string, events: CampusEvent[]) {
  const [state, setState] = useState<AIState<SearchResult>>(initialState());

  const search = useCallback(async (query: string) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await aiSearch(userId, query, events);
      setState({ loading: false, error: null, result });
    } catch (e) {
      setState({ loading: false, error: String(e), result: null });
    }
  }, [userId, events]);

  return { ...state, search };
}

export function useAIRecommendations(
  userId: string,
  events: CampusEvent[],
  favoriteEventIds: string[],
  registeredEventIds: string[]
) {
  const [state, setState] = useState<AIState<RecommendationsResult>>(initialState());

  const recommend = useCallback(async () => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await aiRecommendations(userId, events, favoriteEventIds, registeredEventIds);
      setState({ loading: false, error: null, result });
    } catch (e) {
      setState({ loading: false, error: String(e), result: null });
    }
  }, [userId, events, favoriteEventIds, registeredEventIds]);

  return { ...state, recommend };
}

export function useAIPlanning(userId: string, events: CampusEvent[]) {
  const [state, setState] = useState<AIState<PlanningResult>>(initialState());

  const plan = useCallback(async (constraints: string) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await aiPlanning(userId, constraints, events);
      setState({ loading: false, error: null, result });
    } catch (e) {
      setState({ loading: false, error: String(e), result: null });
    }
  }, [userId, events]);

  return { ...state, plan };
}

export function useAIQA(userId: string, events: CampusEvent[]) {
  const [state, setState] = useState<AIState<QAResult>>(initialState());

  const ask = useCallback(async (question: string) => {
    setState({ loading: true, error: null, result: null });
    try {
      const result = await aiQA(userId, question, events);
      setState({ loading: false, error: null, result });
    } catch (e) {
      setState({ loading: false, error: String(e), result: null });
    }
  }, [userId, events]);

  return { ...state, ask };
}
