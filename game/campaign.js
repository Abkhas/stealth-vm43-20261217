// campaign.js — 28 orchards × 12 nights = 336 levels, 3 medals a
// level = 1,008 medals. Every level is generated from a seed and
// only accepted once the patience bot (below) walks it unseen:
// body unseen, shadow unseen, loot lifted, gate reached.

import { WARDEN_KINDS, wardenStateAt } from './wardens.js';
import { COVER_KINDS } from './cover.js';
import { shadowTipFromLamp, nearestLitLamp, wardenReading } from './shadow-sight.js';

export const ORCHARDS = ['Persimmon Hollow', 'Lantern Row', 'The Drowned Orchard',
  'Moon Gate Yard', 'Boro\'s Beat', 'The Tea House Steps', 'Reed Pond', 'Crate Alley',
  'The Bell Court', 'Sable\'s Roofline', 'Hay Cart Corner', 'The Well House',
  'Bamboo Screen Walk', 'Umbrella Stand', 'The Shrine Gate', 'Woodpile Lane',
  'The Night Market', 'Crane\'s Pond', 'The Sack Store', 'Ladder Row',
  'The Rain Barrels', 'Foxfire Lane', 'The Old Pavilion', 'Magpie Court',
  'The Sniffer\'s Yard', 'Vesper Boughs', 'The Postman\'s Round', 'The Last Orchard'];
export const NIGHTS_PER_ORCHARD = 12;
export const LEVEL_COUNT = ORCHARDS.length * NIGHTS_PER_ORCHARD;   // 336
export const MEDAL_COUNT = LEVEL_COUNT * 3;                          // 1,008
export const GRID_W = 32, GRID_H = 20;

function rng(seed) {
  let s = seed >>> 0;
  return () => { s = (s * 1664525 + 1013904223) >>> 0; return s / 4294967296; };
}

function buildCandidate(index, seed) {
  const rand = rng(seed);
  const night = index % NIGHTS_PER_ORCHARD;
  const start = { x: 1.5, y: 16.5 };
  const loot = { x: 15.5 + Math.floor(rand() * 5), y: 8.5 + Math.floor(rand() * 5) };
  const exit = { x: 30.5, y: 2.5 };
  const cover = [], blocked = new Set();
  const coverCount = 15 + Math.floor(rand() * 6);
  for (let i = 0; i < coverCount; i++) {
    const def = COVER_KINDS[(index * 5 + i * 7) % COVER_KINDS.length];
    const x = 3 + Math.floor(rand() * 26), y = 2 + Math.floor(rand() * 16);
    if (Math.hypot(x - start.x, y - start.y) < 3) continue;
    if (Math.hypot(x - loot.x, y - loot.y) < 2.5) continue;
    if (Math.hypot(x - exit.x, y - exit.y) < 3) continue;
    cover.push({ ...def, x: x + 0.5, y: y + 0.5, r: def.shade ? 2.3 : 1.1 });
    if (def.tall) blocked.add(x + ',' + y);
  }
  const lamps = [];
  for (let i = 0; i < 4; i++)
    lamps.push({ id: i, x: 5 + i * 7 + rand() * 3, y: 4 + rand() * 12 });
  const wardenCount = 3 + Math.min(2, Math.floor(night / 5));
  const wardens = [];
  for (let i = 0; i < wardenCount; i++) {
    const def = WARDEN_KINDS[(index * 3 + i * 5) % WARDEN_KINDS.length];
    const cx = 8 + i * 6 + rand() * 3, cy = 4 + rand() * 11;
    const legs = 2 + Math.floor(rand() * 2);
    const patrol = [];
    for (let j = 0; j < legs; j++)
      patrol.push({ x: Math.max(2, Math.min(29, cx + (rand() - 0.5) * 7)),
                    y: Math.max(2, Math.min(17, cy + (rand() - 0.5) * 6)),
                    stare: rand() * Math.PI * 2 });
    wardens.push({ ...def, patrol, segTicks: 12, doze: def.kind.includes('Dozer') });
  }
  return { index, seed, orchard: ORCHARDS[Math.floor(index / NIGHTS_PER_ORCHARD)],
    night: night + 1, start, loot, exit, cover, blocked, lamps, wardens,
    lootValue: 640 + night * 45 + Math.floor(index / NIGHTS_PER_ORCHARD) * 18,
    lootName: 'Golden Persimmon' };
}

// Danger grid per tick: a cell is dangerous when any warden's
// reading of a thief standing there (body + lamp shadow) rises.
export function dangerGrids(level) {
  const period = 72; // lcm of 24- and 36-tick patrol loops
  const grids = [];
  for (let tick = 0; tick < period; tick++) {
    const states = level.wardens.map(w => wardenStateAt(w, tick));
    const grid = new Uint8Array(GRID_W * GRID_H);
    for (let y = 0; y < GRID_H; y++) for (let x = 0; x < GRID_W; x++) {
      if (level.blocked.has(x + ',' + y)) { grid[y * GRID_W + x] = 1; continue; }
      const p = { x: x + 0.5, y: y + 0.5 };
      const lamp = nearestLitLamp(p, level.lamps, null);
      const tip = shadowTipFromLamp(p, lamp, false);
      const shade = level.cover.some(c => c.shade && Math.hypot(p.x - c.x, p.y - c.y) < c.r);
      for (const w of states)
        if (wardenReading(w, p, tip, level.blocked, shade).rate > 0) {
          grid[y * GRID_W + x] = 1; break;
        }
    }
    grids.push(grid);
  }
  return grids;
}

// The patience bot: breadth-first over (cell, tick, has-loot),
// actions move-or-wait, never entering a dangerous cell. Waiting
// is free for the bot and priced for the player — patience is the
// route the forecast strip teaches.
export function patienceBotRoute(level) {
  const grids = dangerGrids(level);
  const period = grids.length;
  const sx = Math.floor(level.start.x), sy = Math.floor(level.start.y);
  const lx = Math.floor(level.loot.x), ly = Math.floor(level.loot.y);
  const ex = Math.floor(level.exit.x), ey = Math.floor(level.exit.y);
  const key = (x, y, t, loot) => ((loot * period + t) * GRID_H + y) * GRID_W + x;
  const seen = new Set([key(sx, sy, 0, 0)]);
  const queue = [{ x: sx, y: sy, t: 0, loot: 0, steps: 0, waits: 0 }];
  for (let head = 0; head < queue.length; head++) {
    const cur = queue[head];
    if (cur.loot && cur.x === ex && cur.y === ey) return cur;
    if (cur.steps > 900) continue;
    const nt = (cur.t + 1) % period;
    for (const [dx, dy] of [[0, 0], [1, 0], [-1, 0], [0, 1], [0, -1]]) {
      const nx = cur.x + dx, ny = cur.y + dy;
      if (nx < 0 || ny < 0 || nx >= GRID_W || ny >= GRID_H) continue;
      if (grids[nt][ny * GRID_W + nx]) continue;
      const loot = cur.loot || (nx === lx && ny === ly) ? 1 : 0;
      const k = key(nx, ny, nt, loot);
      if (seen.has(k)) continue;
      seen.add(k);
      queue.push({ x: nx, y: ny, t: nt, loot, steps: cur.steps + 1,
                   waits: cur.waits + (dx === 0 && dy === 0 ? 1 : 0) });
    }
  }
  return null;
}

export function generateLevel(index) {
  for (let attempt = 0; attempt < 60; attempt++) {
    const level = buildCandidate(index, 1000003 + index * 131 + attempt * 7919);
    const route = patienceBotRoute(level);
    if (route) { level.botRoute = route; level.attempts = attempt; return level; }
  }
  throw new Error('no unseen route for level ' + index);
}
