import type { Progress } from "./store";

const newer = <T extends { updatedAt: string }>(a: Record<string, T>, b: Record<string, T>) => {
  const out = { ...a };
  for (const [k, v] of Object.entries(b)) if (!out[k] || out[k].updatedAt < v.updatedAt) out[k] = v;
  return out;
};

/**
 * Combine this browser's progress with the copy stored in the account.
 * shortcut: deletions are not tracked, so a deck or subject removed on one device can come
 * back from another device's copy. Add tombstones if that becomes a problem.
 */
export function mergeProgress(local: Progress, server: Progress): Progress {
  const attemptIds = new Set(local.attempts.map((a) => a.id));
  return {
    owner: server.owner,
    qualifications: [...new Set([...server.qualifications, ...local.qualifications])],
    lessons: newer(server.lessons, local.lessons),
    cards: newer(server.cards, local.cards),
    decks: newer(server.decks, local.decks),
    attempts: [...local.attempts, ...server.attempts.filter((a) => !attemptIds.has(a.id))].sort((a, b) =>
      b.finishedAt.localeCompare(a.finishedAt),
    ),
  };
}
