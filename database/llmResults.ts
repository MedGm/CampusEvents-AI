import { getDb } from './db';
import { LLMResult, AssistantFeature } from '@/types/llm';

export async function getCachedResult(
  userId: string,
  feature: AssistantFeature,
  inputText: string
): Promise<LLMResult | null> {
  const db = getDb();
  return db.getFirstAsync<LLMResult>(
    'SELECT * FROM llm_results WHERE userId = ? AND feature = ? AND inputText = ? ORDER BY createdAt DESC LIMIT 1',
    [userId, feature, inputText]
  );
}

export async function saveLLMResult(result: LLMResult): Promise<void> {
  const db = getDb();
  await db.runAsync(
    'INSERT INTO llm_results (id, userId, feature, inputText, outputText, createdAt) VALUES (?, ?, ?, ?, ?, ?)',
    [result.id, result.userId, result.feature, result.inputText, result.outputText, result.createdAt]
  );
}

export async function clearCacheForUser(userId: string): Promise<void> {
  const db = getDb();
  await db.runAsync('DELETE FROM llm_results WHERE userId = ?', [userId]);
}

// Call this when admin mutates the catalog (new fingerprint makes old entries miss anyway,
// but explicit clear avoids unbounded growth)
export async function clearAllCache(): Promise<void> {
  const db = getDb();
  await db.runAsync('DELETE FROM llm_results');
}
