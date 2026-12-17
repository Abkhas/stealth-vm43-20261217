// cover.js — 18 kinds of cover. Tall cover blocks a cone and a
// shadow; shade cover (canopy, awning) only cools suspicion and
// shortens the shadow the lamps can throw.

export const COVER_KINDS = [
  { kind: 'persimmon tree', tall: true, shade: true },
  { kind: 'stone lantern', tall: false, shade: false },
  { kind: 'crate stack', tall: true, shade: false },
  { kind: 'barrel pair', tall: true, shade: false },
  { kind: 'hay cart', tall: true, shade: false },
  { kind: 'market stall', tall: true, shade: true },
  { kind: 'tiled pavilion', tall: true, shade: true },
  { kind: 'bamboo screen', tall: true, shade: false },
  { kind: 'well house', tall: true, shade: true },
  { kind: 'sack pile', tall: true, shade: false },
  { kind: 'pond reeds', tall: false, shade: true },
  { kind: 'stone wall', tall: true, shade: false },
  { kind: 'woodpile', tall: true, shade: false },
  { kind: 'umbrella stand', tall: false, shade: true },
  { kind: 'tea house', tall: true, shade: true },
  { kind: 'fruit ladder', tall: false, shade: false },
  { kind: 'rain barrel', tall: true, shade: false },
  { kind: 'shrine gate', tall: true, shade: true },
];

export function shadeAt(x, y, cover) {
  return cover.some(c => c.shade && Math.hypot(x - c.x, y - c.y) < c.r);
}
