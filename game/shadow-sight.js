// shadow-sight.js — the one verb: wardens read your shadow before
// they see you. A lit lamp throws your shadow away from itself;
// the tip can round a corner your body never crossed, and a warden
// whose cone touches the tip starts naming you. Tree shade and a
// doused lamp shorten the shadow to your feet.

export function shadowTipFromLamp(player, lamp, doused) {
  if (doused) return { x: player.x, y: player.y, length: 0 };
  const dx = player.x - lamp.x, dy = player.y - lamp.y;
  const d = Math.hypot(dx, dy) || 0.001;
  // Close to a lamp the shadow is long; far away it pools short.
  const length = Math.max(0.6, Math.min(7.5, 26 / (d + 2.2)));
  return { x: player.x + (dx / d) * length, y: player.y + (dy / d) * length, length };
}

export function nearestLitLamp(player, lamps, dousedIds) {
  let best = null, bestD = Infinity;
  for (const lamp of lamps) {
    if (dousedIds && dousedIds.has(lamp.id)) continue;
    const d = Math.hypot(player.x - lamp.x, player.y - lamp.y);
    if (d < bestD) { bestD = d; best = lamp; }
  }
  return best;
}

export function lineBlocked(ax, ay, bx, by, blocked) {
  const steps = Math.ceil(Math.hypot(bx - ax, by - ay) * 4);
  for (let i = 1; i < steps; i++) {
    const t = i / steps;
    const cx = Math.floor(ax + (bx - ax) * t), cy = Math.floor(ay + (by - ay) * t);
    if (blocked.has(cx + ',' + cy)) return true;
  }
  return false;
}

export function angleGap(a, b) {
  let g = Math.abs(a - b) % (Math.PI * 2);
  return g > Math.PI ? Math.PI * 2 - g : g;
}

// What one warden makes of you this tick: body in cone is fast,
// shadow tip in cone is slower but reaches round corners, and
// shade (under a tree canopy) cools suspicion instead of feeding it.
export function wardenReading(warden, player, shadowTip, blocked, inShade) {
  const sees = (px, py) => {
    const d = Math.hypot(px - warden.x, py - warden.y);
    if (d > warden.range) return 0;
    const ang = Math.atan2(py - warden.y, px - warden.x);
    if (angleGap(ang, warden.dir) > warden.halfCone) return 0;
    if (lineBlocked(warden.x, warden.y, px, py, blocked)) return 0;
    return 1 - d / (warden.range * 1.6);
  };
  const body = sees(player.x, player.y);
  const shadow = shadowTip ? sees(shadowTip.x, shadowTip.y) : 0;
  if (inShade && body === 0) return { rate: -warden.cool, via: 'shade' };
  if (body > 0) return { rate: warden.bodyRate * body, via: 'body' };
  if (shadow > 0) return { rate: warden.shadowRate * shadow, via: 'shadow' };
  return { rate: -warden.cool * 0.45, via: 'unseen' };
}

export function suspicionBand(pct) {
  if (pct >= 100) return 'NAMED';
  if (pct >= 70) return 'NEAR MISS';
  if (pct >= 40) return 'WARY';
  if (pct >= 15) return 'CURIOUS';
  return 'CALM';
}
