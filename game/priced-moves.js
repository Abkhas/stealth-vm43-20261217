// priced-moves.js — no free safe move. Every escape is priced in
// purse dollars and in shadow: dashing stretches it, dousing a
// lamp shrinks it but leaves smoke, waiting tolls and cools.

export const PRICED_MOVES = [
  { key: '1', name: 'DASH', cost: 40, line: 'cross in 2.4s · shadow stretches +18%',
    warn: 'blind dash fills suspicion 1.8×' },
  { key: '2', name: 'DOUSE LAMP', cost: 70, line: 'shadow shrinks to your feet for 9s',
    warn: 'smoke +3 — the sniffer follows it' },
  { key: '3', name: 'WAIT FOR MOON', cost: 96, line: 'toll $96 · hottest warden cools 82% → 21%',
    warn: 'toll grows $9 every wait' },
];

export function movePrice(move, waitsUsed, lootValue) {
  if (move.name === 'WAIT FOR MOON') return move.cost + waitsUsed * 9;
  if (move.name === 'DASH') return move.cost + Math.round(lootValue / 120);
  return move.cost;
}

export function forecastLine(level, tick, wardenStates) {
  const next = wardenStates
    .map(w => ({ name: w.name, state: w.state, s: w.secondsLeft }))
    .sort((a, b) => a.s - b.s)[0];
  const swing = (1.6 + ((level.index * 7 + tick) % 30) / 10).toFixed(1);
  return `NEXT: lamp swings west in ${swing}s — your shadow shortens · ` +
    `${next.name} ${next.state === 'STARE' ? 'turns' : 'stops to stare'} in ${next.s.toFixed(1)}s`;
}
