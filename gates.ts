// How a canto opens, and what a poet gives you for beating them. (29 Nov 2026)
//
// Before this, every canto asked for all four of its poets: sixteen forced duels before
// the Summit. Now each of the four seasons has a KEEPER. A season is finished when its
// keeper and one other of its poets have been beaten; the rest are there if you want them.
// Everyone you beat still joins. Whitman joins without a duel, so he does not count as
// the "one other". The Summit four are all required, as before.
//
// Shortest climb: 8 duels and the Summit. Longest: all 23 poets.
//
// What a win gives: one keepsake from the poet, kept in the commonplace book (commonplace.ts).
// (Until 8 Dec 2026 optional poets also handed over a Blank Book; BOOKS_FROM_OPTIONAL is 0 now.)

import { CHAPTER_GATES } from './poetsData';
import { SUMMIT_POET_IDS } from './difficulty';

/** The poet who holds each season. Bukowski and Plath already fought on home ground. */
export const KEEPERS: Record<string, string> = {
  SPRING: 'MARY_OLIVER',
  SUMMER: 'LORCA',
  AUTUMN: 'BUKOWSKI',
  WINTER: 'PLATH',
};

/** Beaten poets a season needs, the keeper among them. */
export const SEASON_NEEDS = 2;
/** Joins without a duel, so does not count toward a season. */
export const JOINS_FREE = ['WHITMAN'];
/** Blank Books handed over by a poet you did not have to duel. 0 since 8 Dec 2026: a win gives
 *  one thing, the keepsake (Blank Books already refill to three in each new place). */
export const BOOKS_FROM_OPTIONAL = 0;

const seasons = CHAPTER_GATES.filter((g) => KEEPERS[g.season] && g.chapter < 5);

export const keeperOf = (poetId: string): string | null => {
  const g = seasons.find((s) => KEEPERS[s.season] === poetId);
  return g ? g.season : null;
};
export const isKeeper = (poetId: string): boolean => keeperOf(poetId) !== null;

export interface SeasonProgress {
  season: string;
  keeper: boolean; // keeper beaten
  others: number; // other duelled poets of the season beaten
  othersNeeded: number;
  finished: boolean;
}

export const seasonProgress = (season: string, captured: string[]): SeasonProgress => {
  const g = seasons.find((s) => s.season === season)!;
  const keeperId = KEEPERS[season];
  const keeper = captured.includes(keeperId);
  const others = g.poetIds.filter((id) => id !== keeperId && !JOINS_FREE.includes(id) && captured.includes(id)).length;
  const othersNeeded = SEASON_NEEDS - 1;
  return { season, keeper, others, othersNeeded, finished: keeper && others >= othersNeeded };
};

/** The first season that still stands between the Reader and this poet, or null. */
export const seasonInTheWay = (poetId: string, captured: string[]): SeasonProgress | null => {
  const chapterIndex = CHAPTER_GATES.findIndex((g) => g.poetIds.includes(poetId));
  if (chapterIndex <= 0) return null;
  for (const g of CHAPTER_GATES.slice(0, chapterIndex)) {
    if (!KEEPERS[g.season] || g.chapter >= 5) continue;
    const p = seasonProgress(g.season, captured);
    if (!p.finished) return p;
  }
  return null;
};

/** Did recruiting this poet just finish their season? */
export const justFinishedSeason = (poetId: string, capturedAfter: string[]): string | null => {
  const g = seasons.find((s) => s.poetIds.includes(poetId));
  if (!g || JOINS_FREE.includes(poetId)) return null;
  const after = seasonProgress(g.season, capturedAfter);
  const before = seasonProgress(g.season, capturedAfter.filter((id) => id !== poetId));
  return after.finished && !before.finished ? g.season : null;
};

/** A poet you did not have to duel hands over a Blank Book. */
export const givesBooks = (poetId: string): number =>
  isKeeper(poetId) || SUMMIT_POET_IDS.includes(poetId) || JOINS_FREE.includes(poetId) ? 0 : BOOKS_FROM_OPTIONAL;

/** "KEEPER ✓ · ONE OTHER ✗" — what a season still needs, without naming anyone. */
export const seasonNeedsLine = (p: SeasonProgress): string =>
  `${p.season}: KEEPER ${p.keeper ? '✓' : '✗'}  ·  ONE OTHER ${p.others >= p.othersNeeded ? '✓' : '✗'}`;
