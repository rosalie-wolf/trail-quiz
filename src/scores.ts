export type SavedScore = {
  score: number;
  total: number;
  finishedAt: string;
};

const STORAGE_KEY = "trail-quiz.scores";

export function loadScores(): SavedScore[] {
  try {
    const saved: unknown = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]");
    return Array.isArray(saved) ? saved : [];
  } catch {
    return [];
  }
}

export function saveScore(entry: SavedScore): SavedScore[] {
  const scores = [entry, ...loadScores()];
  localStorage.setItem(STORAGE_KEY, JSON.stringify(scores));
  return scores;
}

export function clearScores(): SavedScore[] {
  localStorage.removeItem(STORAGE_KEY);
  return [];
}
