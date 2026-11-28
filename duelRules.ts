// The numbers behind the three duel rules added on 28 Nov 2026. The game and the simulator
// both read this file, so they cannot drift apart.
//
//   SETUP   A boost or a weaken no longer ends your turn. One a round, then you still recite.
//   LISTEN  Every poet can listen instead of reciting. The verse the opponent has told lands
//           at LISTEN_TAKEN of its strength and cannot leave you Lost for Words, and your next
//           verse hits LISTEN_NEXT times as hard. You cannot listen two rounds running.
//   TAG     Swap your lead and your second. It costs the turn, and the poet walking on takes
//           the told verse.
export const LISTEN_TAKEN = 0.5;
export const LISTEN_NEXT = 1.5;
