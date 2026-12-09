// =============================================================================
// DIFFICULTY: the shape of the climb
// -----------------------------------------------------------------------------
// The target: pick it up, lose a couple of times until you get the hang of it,
// then beat it. A careful player should lose two or three duels over a climb;
// a careless one, eight or so; nobody should hit a duel they cannot win.
//
// Three dials, all per poet, all applying only when that poet is the one you
// are challenging on the climb (never when the poet fights for you, never in
// Free Duel):
//
//   HOME_EDGE        how much harder the poet hits on their own ground
//   HOME_GUARD       how much of each verse aimed at them lands (1 = all of it)
//   BOOK_THRESHOLD   how tired the poet must be before the blank book works
//                    (share of full strength; everyone else uses 0.25)
//
// Tune with `npm run balance`, which reads this file.
// =============================================================================

// 28 Nov 2026: re-tuned for the three duel rules in duelRules.ts (Bukowski, Plath, Keats and Dante up a step).
// 26 Nov 2026: Paul asked for the Summit half a notch harder. Shakespeare, Keats and Dante
// moved a small step; Sappho, the first of the four, stayed. Shakespeare tips from always
// beaten to almost never beaten near guard 0.5 / edge 1.6, so do not go there.
export const HOME_EDGE: Record<string, number> = {
  BUKOWSKI: 1.6, // Autumn's hard duel
  PLATH: 1.7, // Winter's hard duel
  SAPPHO: 1.15,
  SHAKESPEARE: 1.48,
  KEATS: 1.4,
  DANTE: 1.5,
};

export const BOOK_THRESHOLD: Record<string, number> = { SAPPHO: 0.2, SHAKESPEARE: 0.2, KEATS: 0.2, DANTE: 0.2 };

/** A Summit loss sends you back to the poet who beat you, not to the first of the four. */
export const SUMMIT_LOSS_RESUMES = true;

export const HOME_GUARD: Record<string, number> = {
  BUKOWSKI: 0.6,
  PLATH: 0.55,
  SAPPHO: 0.8,
  SHAKESPEARE: 0.56,
  // Keats needs none: Bright Star already caps every verse at a quarter of his strength
  DANTE: 0.6,
};

// 28 Nov 2026: three new duel rules (duelRules.ts) made the player stronger, so every poet
// without a dial of their own gets a small base one on the climb. The Harbor is exempt:
// those are the first duels, played before anyone has learned the rules.
export const BASE_EDGE = 1;
export const BASE_GUARD = 0.84;
export const BASE_EXEMPT = ['WHITMAN', 'MARY_OLIVER', 'DARWISH', 'HUGHES', 'RUMI'];

/** A beaten Summit poet is yours, but stays on the Summit until the last of the four is beaten.
 *  (Otherwise Sappho, a Spring poet with 200 strength, leads against Dante and the finale is the easiest duel of the four.) */
export const SUMMIT_POETS_WAIT = true;
export const SUMMIT_POET_IDS = ['SAPPHO', 'SHAKESPEARE', 'KEATS', 'DANTE'];
export const summitPoetWaits = (poetId: string, capturedIds: string[]): boolean =>
  SUMMIT_POETS_WAIT && SUMMIT_POET_IDS.includes(poetId) && !SUMMIT_POET_IDS.every((id) => capturedIds.includes(id));
export const onHomeGround = (enemyPoetId: string): boolean => (HOME_EDGE[enemyPoetId] ?? 1) !== 1 || (HOME_GUARD[enemyPoetId] ?? 1) !== 1;

export const hasOwnEdge = (enemyPoetId: string): boolean => HOME_EDGE[enemyPoetId] !== undefined || BASE_EXEMPT.includes(enemyPoetId);
export const hasOwnGuard = (enemyPoetId: string): boolean => HOME_GUARD[enemyPoetId] !== undefined || BASE_EXEMPT.includes(enemyPoetId) || enemyPoetId === 'KEATS';
export const homeEdge = (enemyPoetId: string): number => (HOME_EDGE[enemyPoetId] ?? (hasOwnEdge(enemyPoetId) ? 1 : BASE_EDGE)) * easeEdge(enemyPoetId);
export const homeGuard = (enemyPoetId: string): number => (HOME_GUARD[enemyPoetId] ?? (hasOwnGuard(enemyPoetId) ? 1 : BASE_GUARD)) * easeGuard(enemyPoetId);

/** The blank book's window for this poet. `lostForWords` widens it by the usual ten points. */
export const bookThreshold = (enemyPoetId: string, base: number, bonus: number, lostForWords: boolean): number => {
  const own = BOOK_THRESHOLD[enemyPoetId];
  const b = own ?? base;
  return lostForWords ? b + (bonus - base) : b;
};

// SECOND WIND (Paul, 9 Dec 2026). The first real duel is where new players decide whether to
// keep going, and the simulator has them losing it about seven times in ten. The first try
// stays as it is; each loss to one of these poets makes the next try a step easier (they hit
// softer and your verses land harder), down to a floor. Kept per browser. Never applies in
// the balance simulator, which has no losses recorded.
export const EASE_AFTER_LOSS: Record<string, { step: number; maxSteps: number }> = {
  MARY_OLIVER: { step: 0.05, maxSteps: 3 }, // sim, new player: 30% first try, then about 55%, 70%, and a sure win on the fourth
};
const LOSS_KEY = 'poetmon_losses';
const readLosses = (): Record<string, number> => {
  try {
    if (typeof localStorage === 'undefined') return {};
    return JSON.parse(localStorage.getItem(LOSS_KEY) || '{}') || {};
  } catch {
    return {};
  }
};
export const recordClimbLoss = (enemyPoetId: string): void => {
  if (!EASE_AFTER_LOSS[enemyPoetId]) return;
  try {
    const l = readLosses();
    l[enemyPoetId] = (l[enemyPoetId] ?? 0) + 1;
    localStorage.setItem(LOSS_KEY, JSON.stringify(l));
  } catch {
    // ignore
  }
};
/** How many steps easier this poet is now (0 on the first try). */
export const easeSteps = (enemyPoetId: string): number => {
  const e = EASE_AFTER_LOSS[enemyPoetId];
  if (!e) return 0;
  return Math.min(e.maxSteps, readLosses()[enemyPoetId] ?? 0);
};
/** Their verses hit this much softer (1 = no change). */
export const easeEdge = (enemyPoetId: string): number => 1 - (EASE_AFTER_LOSS[enemyPoetId]?.step ?? 0) * easeSteps(enemyPoetId);
/** Your verses land this much harder (1 = no change). */
export const easeGuard = (enemyPoetId: string): number => 1 + (EASE_AFTER_LOSS[enemyPoetId]?.step ?? 0) * easeSteps(enemyPoetId);
