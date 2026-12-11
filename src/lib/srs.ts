// Leitner-style spaced repetition. Each card sits in a level from 0 to 5.
// "Knew it" moves a card up a level and pushes its next review further away.
// "Still learning" drops it to level 0 and brings it back within minutes.

export type CardState = {
  level: number;
  due: string; // ISO time
  reviews: number;
  lapses: number;
  updatedAt: string;
};

export const MAX_LEVEL = 5;
const DAY = 24 * 60 * 60 * 1000;
/** Days until the next review after reaching each level. */
const INTERVAL_DAYS = [0, 1, 3, 7, 16, 35];
const RELEARN_MS = 10 * 60 * 1000;

export function review(state: CardState | undefined, knew: boolean, now = new Date()): CardState {
  const prev = state ?? { level: 0, due: now.toISOString(), reviews: 0, lapses: 0, updatedAt: now.toISOString() };
  const level = knew ? Math.min(prev.level + 1, MAX_LEVEL) : 0;
  const wait = knew ? INTERVAL_DAYS[level] * DAY : RELEARN_MS;
  return {
    level,
    due: new Date(now.getTime() + wait).toISOString(),
    reviews: prev.reviews + 1,
    lapses: prev.lapses + (!knew && prev.level > 0 ? 1 : 0),
    updatedAt: now.toISOString(),
  };
}

/**
 * New cards (no state yet) count as due. The clock is only read when there is a state
 * to compare, so prerendering with no progress stays static.
 */
export const isDue = (state: CardState | undefined, now?: Date) =>
  !state || new Date(state.due).getTime() <= (now ?? new Date()).getTime();
