// main.js — live loop: move the tanuki, watch every warden's
// suspicion, spend purse on the priced escapes, lift the Golden
// Persimmon and reach the shrine gate before anyone names you.

import { generateLevel, LEVEL_COUNT } from './campaign.js';
import { WARDEN_KINDS, wardenStateAt } from './wardens.js';
import { COVER_KINDS, shadeAt } from './cover.js';
import { shadowTipFromLamp, nearestLitLamp, wardenReading, suspicionBand } from './shadow-sight.js';
import { PRICED_MOVES, movePrice, forecastLine } from './priced-moves.js';
import { drawOrchard, drawAlmanac, drawTitle, coverState, recoveryState, gateState, smokeState, W, H } from './render-orchard.js';

const canvas = document.getElementById('game');
canvas.width = W; canvas.height = H;
const ctx = canvas.getContext('2d');
const shot = new URLSearchParams(location.search).get('shot');

const SPECIES = { Boar: 'boar', Owl: 'owl', Badger: 'badger', Crane: 'crane' };
let levelIndex = 186, level, hero, purse = 1240, suspicion, doused, douseUntil,
  waits, hasLoot, startedAt, message, dashUntil, audio;

function loadLevel(i) {
  level = generateLevel(i);
  hero = { ...level.start };
  suspicion = level.wardens.map(() => 0);
  doused = new Set(); douseUntil = 0; waits = 0; hasLoot = false;
  startedAt = performance.now(); dashUntil = 0;
  message = `${level.orchard} — night ${level.night}: lift the ${level.lootName} ($${level.lootValue}), reach the gate.`;
}
loadLevel(levelIndex);

function beep(freq, dur = 0.09, gain = 0.05) {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    const o = audio.createOscillator(), g = audio.createGain();
    o.frequency.value = freq; g.gain.value = gain;
    o.connect(g).connect(audio.destination); o.start(); o.stop(audio.currentTime + dur);
  } catch (e) { /* silent play is labelled on screen */ }
}

const keys = new Set();
addEventListener('keydown', e => {
  keys.add(e.key.toLowerCase());
  if (e.key === '1') dash();
  if (e.key === '2') douse();
  if (e.key === '3') waitForMoon();
  if (e.key.toLowerCase() === 'r') loadLevel(levelIndex);
});
addEventListener('keyup', e => keys.delete(e.key.toLowerCase()));
canvas.addEventListener('click', () => { beep(660); message = 'Pebble thrown — nearest warden glances at the splash.'; });

function spend(move) {
  const price = movePrice(move, waits, level.lootValue);
  if (purse < price) { message = `Purse $${purse} cannot pay $${price} for ${move.name}.`; return false; }
  purse -= price; return price;
}
function dash() {
  const paid = spend(PRICED_MOVES[0]); if (!paid) return;
  dashUntil = performance.now() + 2400;
  suspicion = suspicion.map(s => Math.min(99, s * 1.18));
  message = `DASH −$${paid}: cross in 2.4s, shadow stretched +18%.`;
  beep(880);
}
function douse() {
  const paid = spend(PRICED_MOVES[1]); if (!paid) return;
  const lamp = nearestLitLamp(hero, level.lamps, doused);
  if (lamp) doused.add(lamp.id);
  douseUntil = performance.now() + 9000;
  message = `DOUSE −$${paid}: shadow at your feet for 9s. Smoke +3.`;
  beep(330, 0.16);
}
function waitForMoon() {
  const paid = spend(PRICED_MOVES[2]); if (!paid) return;
  waits++;
  const hot = suspicion.indexOf(Math.max(...suspicion));
  suspicion[hot] = Math.min(suspicion[hot], 21);
  message = `WAIT −$${paid}: moon clears the roof, ${level.wardens[hot].name} cools to 21%.`;
  beep(520, 0.14);
}

let last = performance.now(), stepTimer = 0;
function frame(now) {
  const dt = Math.min(0.05, (now - last) / 1000); last = now;
  const tick = Math.floor((now - startedAt) / 250);
  const states = level.wardens.map(w => wardenStateAt(w, tick));
  // movement, blocked by tall cover
  const speed = (keys.has('shift') || now < dashUntil) ? 7.4 : 4.4;
  let mx = (keys.has('d') || keys.has('arrowright') ? 1 : 0) - (keys.has('a') || keys.has('arrowleft') ? 1 : 0);
  let my = (keys.has('s') || keys.has('arrowdown') ? 1 : 0) - (keys.has('w') || keys.has('arrowup') ? 1 : 0);
  const mag = Math.hypot(mx, my) || 1;
  const nx = Math.max(0.6, Math.min(31.4, hero.x + mx / mag * speed * dt));
  const ny = Math.max(0.6, Math.min(19.4, hero.y + my / mag * speed * dt));
  if (!level.blocked.has(Math.floor(nx) + ',' + Math.floor(hero.y))) hero.x = nx;
  if (!level.blocked.has(Math.floor(hero.x) + ',' + Math.floor(ny))) hero.y = ny;
  // shadow + suspicion, the recoverable detection loop
  if (now > douseUntil && doused.size) doused.clear();
  const lamp = nearestLitLamp(hero, level.lamps, doused);
  const tip = lamp ? shadowTipFromLamp(hero, lamp, false) : { x: hero.x, y: hero.y };
  const shade = shadeAt(hero.x, hero.y, level.cover);
  let named = null;
  states.forEach((w, i) => {
    const before = suspicion[i];
    const r = wardenReading(w, hero, tip, level.blocked, shade);
    suspicion[i] = Math.max(0, Math.min(100, before + r.rate * dt));
    if (before < 70 && suspicion[i] >= 70) { beep(1180, 0.12, 0.07); message = `NEAR MISS! ${w.name} at ${Math.round(suspicion[i])}% via your ${r.via} — break the line!`; }
    if (suspicion[i] >= 100) named = w;
  });
  stepTimer -= dt;
  if (stepTimer <= 0) {  // footsteps tell you where the nearest guard is
    const near = Math.min(...states.map(w => Math.hypot(w.x - hero.x, w.y - hero.y)));
    if (near < 9) beep(180, 0.05, 0.02 + (9 - near) * 0.006);
    stepTimer = 0.55;
  }
  if (!hasLoot && Math.hypot(hero.x - level.loot.x, hero.y - level.loot.y) < 1.1) {
    hasLoot = true; purse += level.lootValue;
    message = `${level.lootName} lifted (+$${level.lootValue}) — now the gate, unseen.`;
    beep(990, 0.15);
  }
  if (named) {
    message = `${named.name} NAMES YOU — shadow read at 100%. R retries the night.`;
    suspicion = suspicion.map(() => 0); hero = { ...level.start }; hasLoot = false;
    beep(196, 0.3, 0.08);
  }
  if (hasLoot && Math.hypot(hero.x - level.exit.x, hero.y - level.exit.y) < 1.4) {
    const peak = Math.round(Math.max(...suspicion));
    levelIndex = (levelIndex + 1) % LEVEL_COUNT;
    loadLevel(levelIndex);
    message = `UNSEEN ${peak < 40 ? 'S' : peak < 70 ? 'A' : 'B'} — peak ${peak}%. Next: ${level.orchard}, night ${level.night}.`;
    beep(1320, 0.2);
  }
  const hot = suspicion.indexOf(Math.max(...suspicion));
  const hotW = states[hot];
  drawOrchard(ctx, {
    seed: 11 + levelIndex, level: levelIndex + 1, purse,
    timer: Math.floor((now - startedAt) / 1000),
    headline: hasLoot ? `REACH THE GATE — ${hotW.name.toUpperCase()} AT ${Math.round(suspicion[hot])}%, $${level.lootValue} AT STAKE`
      : `LIFT THE PERSIMMON — ${hotW.name.toUpperCase()} READS SHADOWS, $${level.lootValue} WAITS`,
    hero, tip, lampLit: doused.size === 0,
    nearMiss: suspicion[hot] >= 40 ? `${suspicionBand(suspicion[hot])}! ${hotW.name.toUpperCase()} ${Math.round(suspicion[hot])}%${shade ? ' — TREE SHADE COOLING' : ''}` : null,
    wardens: states.map((w, i) => ({
      x: w.x, y: w.y, dir: w.dir, len: w.range * 62, half: w.halfCone,
      hot: suspicion[i] >= 40, species: SPECIES[w.kind.split(' ')[0]] || 'badger',
      coat: w.coat, skin: w.skin, hat: w.hat, tool: w.tool,
      facing: Math.cos(w.dir) >= 0 ? 1 : -1,
      bubble: suspicion[i] >= 70 ? '!' : suspicion[i] >= 30 ? '?' : null, s: 1.12,
    })),
    calls: [
      { s: `${hotW.name.toUpperCase()} ${hotW.state} · ${hotW.secondsLeft.toFixed(1)}s · ${Math.round(suspicion[hot])}%`,
        x: Math.max(6, Math.min(26, hotW.x)), y: Math.max(2.2, hotW.y - 3.4), fill: '#ffe3de', size: 24 },
      { s: `YOU · ${Math.round(suspicion[hot])}% SEEN${hasLoot ? ' · 🍊 $' + level.lootValue : ''}`,
        x: Math.max(5, Math.min(27, hero.x)), y: Math.max(2.2, hero.y - 3.2),
        fill: '#241a2e', color: '#ffca6a', size: 23 },
    ],
    forecast: forecastLine(level, tick, states) + '  ·  ' + message,
  });
  requestAnimationFrame(frame);
}

if (shot === 'cover') drawOrchard(ctx, coverState());
else if (shot === 'recovery') drawOrchard(ctx, recoveryState());
else if (shot === 'gate') drawOrchard(ctx, gateState());
else if (shot === 'smoke') drawOrchard(ctx, smokeState());
else requestAnimationFrame(frame);
