// wardens.js — 18 warden kinds, each one silhouette, hat, tool and
// a different way of reading a shadow. Rates are suspicion %/second.

export const WARDEN_KINDS = [
  { kind: 'Boar Captain', name: 'Boro', hat: 'tricorn', tool: 'net', range: 7.2, halfCone: 0.62, bodyRate: 46, shadowRate: 30, cool: 14, coat: '#b5342c', skin: '#e8a58c' },
  { kind: 'Owl Lookout', name: 'Sable', hat: 'hood', tool: 'spyglass', range: 9.0, halfCone: 0.45, bodyRate: 38, shadowRate: 34, cool: 10, coat: '#3d4a7a', skin: '#d9c9a8' },
  { kind: 'Badger Sweeper', name: 'Miso', hat: 'flatcap', tool: 'broom', range: 6.0, halfCone: 0.7, bodyRate: 40, shadowRate: 22, cool: 16, coat: '#4a6b4f', skin: '#cfd4d6' },
  { kind: 'Crane Dozer', name: 'Pell', hat: 'straw', tool: 'bell', range: 6.6, halfCone: 0.55, bodyRate: 34, shadowRate: 18, cool: 20, coat: '#7a5aa0', skin: '#f2ead8' },
  { kind: 'Fox Lamplighter', name: 'Rook', hat: 'cap', tool: 'lamp-pole', range: 6.8, halfCone: 0.6, bodyRate: 42, shadowRate: 36, cool: 12, coat: '#c96a1e', skin: '#f0c8a0' },
  { kind: 'Mole Listener', name: 'Tunn', hat: 'earflap', tool: 'horn', range: 5.2, halfCone: 0.9, bodyRate: 36, shadowRate: 14, cool: 18, coat: '#5a4632', skin: '#c9a58c' },
  { kind: 'Heron Fisher', name: 'Vela', hat: 'sunhat', tool: 'spear', range: 8.2, halfCone: 0.5, bodyRate: 40, shadowRate: 26, cool: 11, coat: '#2e7a8a', skin: '#e8e2d0' },
  { kind: 'Cat Nightwatch', name: 'Nix', hat: 'hood', tool: 'lantern', range: 7.6, halfCone: 0.58, bodyRate: 48, shadowRate: 38, cool: 9, coat: '#2c2c3a', skin: '#b8b0c8' },
  { kind: 'Goat Bellringer', name: 'Bram', hat: 'bellcap', tool: 'bell', range: 6.2, halfCone: 0.66, bodyRate: 38, shadowRate: 20, cool: 15, coat: '#8a7a3a', skin: '#e0d4b8' },
  { kind: 'Raven Clerk', name: 'Quill', hat: 'visor', tool: 'ledger', range: 7.0, halfCone: 0.52, bodyRate: 36, shadowRate: 32, cool: 10, coat: '#24303e', skin: '#9aa8b8' },
  { kind: 'Otter Ferryman', name: 'Senn', hat: 'oilskin', tool: 'oar', range: 6.4, halfCone: 0.64, bodyRate: 41, shadowRate: 24, cool: 14, coat: '#6b4a2a', skin: '#d8b490' },
  { kind: 'Hare Runner', name: 'Pip', hat: 'scarf', tool: 'whistle', range: 6.9, halfCone: 0.6, bodyRate: 44, shadowRate: 28, cool: 17, coat: '#a03a5a', skin: '#ecd8c8' },
  { kind: 'Tortoise Keeper', name: 'Old Moss', hat: 'moss', tool: 'keys', range: 5.6, halfCone: 0.72, bodyRate: 32, shadowRate: 16, cool: 22, coat: '#3f5a3a', skin: '#b8c49a' },
  { kind: 'Magpie Counter', name: 'Tally', hat: 'visor', tool: 'abacus', range: 7.4, halfCone: 0.5, bodyRate: 39, shadowRate: 33, cool: 10, coat: '#1e4a5a', skin: '#e8e8f0' },
  { kind: 'Dog Sniffer', name: 'Fen', hat: 'cap', tool: 'nose', range: 6.0, halfCone: 0.85, bodyRate: 45, shadowRate: 19, cool: 13, coat: '#7a4a2a', skin: '#e8c8a8' },
  { kind: 'Bat Eavesdropper', name: 'Vesper', hat: 'hood', tool: 'ear', range: 5.8, halfCone: 0.8, bodyRate: 37, shadowRate: 21, cool: 12, coat: '#4a2e5a', skin: '#c8a8c8' },
  { kind: 'Stork Postman', name: 'Post', hat: 'postcap', tool: 'satchel', range: 7.8, halfCone: 0.48, bodyRate: 35, shadowRate: 27, cool: 11, coat: '#2a5a8a', skin: '#f0e8d8' },
  { kind: 'Weasel Understudy', name: 'Slink', hat: 'flatcap', tool: 'mirror', range: 6.6, halfCone: 0.57, bodyRate: 43, shadowRate: 35, cool: 14, coat: '#8a3a2a', skin: '#e8d0b0' },
];

// A warden walks its patrol loop and pauses to stare at each end;
// stateAt is pure in tick so the bot, the forecast strip and the
// live game all agree on where every cone points next.
export function wardenStateAt(warden, tick) {
  const pts = warden.patrol;
  const seg = warden.segTicks;
  const total = pts.length * seg;
  const t = ((tick % total) + total) % total;
  const i = Math.floor(t / seg), f = (t % seg) / seg;
  const a = pts[i], b = pts[(i + 1) % pts.length];
  const move = Math.min(1, f / 0.72);            // walk, then stare
  const x = a.x + (b.x - a.x) * move, y = a.y + (b.y - a.y) * move;
  const walkDir = Math.atan2(b.y - a.y, b.x - a.x);
  const stareDir = a.stare !== undefined ? a.stare : walkDir;
  const dir = f < 0.72 ? walkDir : stareDir;
  const state = f < 0.72 ? 'PATROL' : (warden.doze && i === 0 ? 'DOZE' : 'STARE');
  const ticksLeft = Math.ceil(seg * (f < 0.72 ? 0.72 - f : 1 - f));
  return { ...warden, x, y, dir, state, secondsLeft: ticksLeft / 4 };
}
