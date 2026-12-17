// verify.mjs — honest counts: every level generated, the patience
// bot walked unseen (body + shadow) to loot and gate, kinds summed
// from the data tables the game itself imports.
import { ORCHARDS, NIGHTS_PER_ORCHARD, LEVEL_COUNT, MEDAL_COUNT, generateLevel } from '../game/campaign.js';
import { WARDEN_KINDS } from '../game/wardens.js';
import { COVER_KINDS } from '../game/cover.js';

let cleared = 0, totalSteps = 0, totalWaits = 0, maxAttempts = 0;
for (let i = 0; i < LEVEL_COUNT; i++) {
  const level = generateLevel(i);
  if (!level.botRoute) throw new Error(`level ${i} has no unseen route`);
  cleared++; totalSteps += level.botRoute.steps; totalWaits += level.botRoute.waits;
  maxAttempts = Math.max(maxAttempts, level.attempts);
}
console.log(`orchards=${ORCHARDS.length} nights=${NIGHTS_PER_ORCHARD} levels=${LEVEL_COUNT} medals=${MEDAL_COUNT}`);
console.log(`wardenKinds=${WARDEN_KINDS.length} coverKinds=${COVER_KINDS.length}`);
console.log(`patienceBot cleared ${cleared}/${LEVEL_COUNT} unseen, avgSteps=${(totalSteps / cleared).toFixed(1)} avgWaits=${(totalWaits / cleared).toFixed(1)} maxSeedAttempts=${maxAttempts}`);
if (cleared !== 336 || MEDAL_COUNT !== 1008 || WARDEN_KINDS.length !== 18 || COVER_KINDS.length !== 18)
  process.exit(1);
console.log('VERIFY OK');
