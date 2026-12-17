// render-orchard.js — one illustrated dusk orchard filling the
// sheet: tiled roofs, persimmon trees, stone lanterns throwing
// long shadows, chunky wardens with faces, solid red cones to the
// edges. No labelled boxes: cover is painted, not diagrammed.

export const W = 1280, H = 800;
const INK = '#241a2e', CREAM = '#fff6e3', RED = '#d92b1f';

function rr(c, x, y, w, h, r) {
  c.beginPath(); c.moveTo(x + r, y);
  c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r);
  c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath();
}
function txt(c, s, x, y, size, color, align = 'left', weight = 800) {
  c.font = `${weight} ${size}px Arial, Helvetica, sans-serif`;
  c.textAlign = align; c.textBaseline = 'middle'; c.fillStyle = color;
  c.fillText(s, x, y);
}
function ellipse(c, x, y, rx, ry, color) {
  c.fillStyle = color; c.beginPath(); c.ellipse(x, y, rx, ry, 0, 0, 7); c.fill();
}
let seed = 7;
function rnd() { seed = (seed * 1664525 + 1013904223) >>> 0; return seed / 4294967296; }

// Scene mapping: grid 32×20 squashed into the diorama board.
export const SCENE = { x: 16, y: 126, w: 1248, h: 496 };
export function gx(g) { return SCENE.x + (g / 32) * SCENE.w; }
export function gy(g) { return SCENE.y + (g / 20) * SCENE.h; }

function drawSkyAndGround(c, night) {
  const sky = c.createLinearGradient(0, SCENE.y, 0, SCENE.y + 150);
  if (night) { sky.addColorStop(0, '#1b2348'); sky.addColorStop(1, '#4a3a6b'); }
  else { sky.addColorStop(0, '#3a3f7d'); sky.addColorStop(0.6, '#b45a6b'); sky.addColorStop(1, '#e8905a'); }
  c.fillStyle = sky; c.fillRect(SCENE.x, SCENE.y, SCENE.w, 150);
  // moon, stars, distant roof silhouettes
  ellipse(c, gx(28.6), gy(1.5), 26, 26, '#ffeec2');
  ellipse(c, gx(28.2), gy(1.35), 22, 22, night ? '#232c56' : '#56507e');
  c.fillStyle = 'rgba(255,246,220,0.85)';
  for (let i = 0; i < 46; i++) { const x = SCENE.x + rnd() * SCENE.w, y = SCENE.y + rnd() * 86; c.fillRect(x, y, 2.4, 2.4); }
  c.fillStyle = 'rgba(30,24,54,0.75)';
  for (const [bx, bw] of [[0.4, 5], [9.5, 6], [20, 5.4], [26.5, 4.6]]) {
    c.beginPath(); c.moveTo(gx(bx), gy(3.4)); c.lineTo(gx(bx + bw / 2), gy(1.9));
    c.lineTo(gx(bx + bw), gy(3.4)); c.closePath(); c.fill();
  }
  const gnd = c.createLinearGradient(0, SCENE.y + 110, 0, SCENE.y + SCENE.h);
  if (night) { gnd.addColorStop(0, '#3d4a52'); gnd.addColorStop(1, '#2c3a42'); }
  else { gnd.addColorStop(0, '#8a9a58'); gnd.addColorStop(0.5, '#7d8f4e'); gnd.addColorStop(1, '#67793f'); }
  c.fillStyle = gnd; c.fillRect(SCENE.x, SCENE.y + 108, SCENE.w, SCENE.h - 108);
  // mown stripes + texture speckle + fallen persimmons
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? 'rgba(255,240,200,0.055)' : 'rgba(20,40,20,0.07)';
    c.fillRect(SCENE.x + i * SCENE.w / 8, SCENE.y + 108, SCENE.w / 8, SCENE.h - 108);
  }
  for (let i = 0; i < 900; i++) {
    const x = SCENE.x + rnd() * SCENE.w, y = SCENE.y + 112 + rnd() * (SCENE.h - 116);
    c.fillStyle = rnd() < 0.12 ? 'rgba(240,140,40,0.8)' : (rnd() < 0.5 ? 'rgba(255,255,220,0.13)' : 'rgba(24,44,24,0.16)');
    c.fillRect(x, y, 3, 2);
  }
  // stepping-stone path, gate to pond
  for (let i = 0; i < 15; i++) {
    const t = i / 14, x = gx(30 - t * 24), y = gy(3.6 + t * 13.4) + Math.sin(t * 9) * 12;
    ellipse(c, x, y + 5, 34, 11, 'rgba(30,30,40,0.25)');
    ellipse(c, x, y, 34, 11, night ? '#8b93a0' : '#c9bda6');
    ellipse(c, x - 6, y - 3, 20, 6, 'rgba(255,255,255,0.28)');
  }
  // pond, bottom-left, with moon glints and reeds
  ellipse(c, gx(3.6), gy(17.6), 150, 52, 'rgba(24,34,54,0.35)');
  const pond = c.createRadialGradient(gx(3.4), gy(17.2), 12, gx(3.6), gy(17.6), 150);
  pond.addColorStop(0, night ? '#7d9cc4' : '#a8c8d8'); pond.addColorStop(1, night ? '#33507e' : '#5a86a8');
  c.fillStyle = pond; c.beginPath(); c.ellipse(gx(3.6), gy(17.6), 146, 49, 0, 0, 7); c.fill();
  c.strokeStyle = 'rgba(255,240,200,0.75)'; c.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const y = gy(16.9) + i * 9; c.beginPath();
    c.moveTo(gx(2.6) + (i % 3) * 22, y); c.lineTo(gx(3.6) + (i % 3) * 18, y); c.stroke();
  }
  c.strokeStyle = '#3f6b3a'; c.lineWidth = 4;
  for (let i = 0; i < 9; i++) {
    const x = gx(0.8) + i * 27 + rnd() * 10;
    c.beginPath(); c.moveTo(x, gy(18.6)); c.quadraticCurveTo(x + 5, gy(17.4), x + (rnd() * 14 - 7), gy(16.7)); c.stroke();
  }
}

function drawWallAndGate(c) {
  const { x, y, w, h } = SCENE;
  c.save();
  // thick stone wall with coping stones and cast shadow
  c.fillStyle = 'rgba(24,18,40,0.35)'; c.fillRect(x + 10, y + h - 4, w, 14);
  const wall = (wx, wy, ww, wh) => {
    c.fillStyle = '#9a8f7d'; c.fillRect(wx, wy, ww, wh);
    c.fillStyle = '#b8ab93'; c.fillRect(wx, wy, ww, 7);
    c.strokeStyle = 'rgba(70,58,44,0.55)'; c.lineWidth = 2;
    for (let i = 0; i < ww / 46; i++) { c.beginPath(); c.moveTo(wx + i * 46, wy + 7); c.lineTo(wx + i * 46, wy + wh); c.stroke(); }
    c.beginPath(); c.moveTo(wx, wy + wh / 2 + 3); c.lineTo(wx + ww, wy + wh / 2 + 3); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(wx, wy, ww, wh);
  };
  wall(x, y + h - 26, w, 26);
  wall(x, y + 96, 24, h - 96);
  wall(x + w - 24, y + 96, 24, h - 96);
  // shrine gate, top right — the EXIT
  const ex = gx(28.55), ey = gy(0.55);
  c.fillStyle = 'rgba(24,18,40,0.3)'; c.fillRect(ex + 8, ey + 118, 104, 12);
  c.fillStyle = '#8a2f26';
  c.fillRect(ex + 6, ey + 26, 15, 96); c.fillRect(ex + 83, ey + 26, 15, 96);
  c.fillStyle = '#a83a2c'; rr(c, ex - 12, ey, 128, 20, 8); c.fill();
  c.strokeStyle = INK; c.lineWidth = 3; rr(c, ex - 12, ey, 128, 20, 8); c.stroke();
  c.fillStyle = '#8a2f26'; c.fillRect(ex + 2, ey + 38, 100, 11);
  // glowing doorway + EXIT sign
  const door = c.createLinearGradient(0, ey + 49, 0, ey + 122);
  door.addColorStop(0, '#ffe9a8'); door.addColorStop(1, '#f5a83c');
  c.fillStyle = door; c.fillRect(ex + 21, ey + 49, 62, 73);
  c.fillStyle = '#1e7a3c'; rr(c, ex + 14, ey + 54, 76, 34, 7); c.fill();
  c.strokeStyle = '#fff6e3'; c.lineWidth = 2.5; rr(c, ex + 14, ey + 54, 76, 34, 7); c.stroke();
  txt(c, 'EXIT', ex + 52, ey + 72, 27, '#ffffff', 'center');
  txt(c, '🔔', ex + 52, ey + 104, 20, '#fff', 'center');
  c.restore();
}

function drawBuilding(c, gx0, gw, roofColor, awning, sign) {
  const x = gx(gx0), w = gw * SCENE.w / 32, top = gy(1.15), wallY = gy(3.1), base = gy(5.6);
  ellipse(c, x + w / 2 + 16, base + 8, w / 2, 13, 'rgba(24,18,40,0.32)');
  c.fillStyle = '#f3e2c2'; c.fillRect(x + 8, wallY, w - 16, base - wallY);
  c.strokeStyle = INK; c.lineWidth = 3; c.strokeRect(x + 8, wallY, w - 16, base - wallY);
  // lit windows + door
  for (let i = 0; i < 3; i++) {
    const wx = x + 24 + i * (w - 70) / 2;
    c.fillStyle = '#ffca6a'; c.fillRect(wx, wallY + 16, 34, 40);
    c.strokeStyle = '#7a4a2a'; c.lineWidth = 3; c.strokeRect(wx, wallY + 16, 34, 40);
    c.beginPath(); c.moveTo(wx + 17, wallY + 16); c.lineTo(wx + 17, wallY + 56); c.stroke();
  }
  c.fillStyle = '#7a4a2a'; c.fillRect(x + w / 2 - 17, base - 52, 34, 52);
  ellipse(c, x + w / 2 + 9, base - 26, 3.4, 3.4, '#ffca6a');
  // striped awning
  for (let i = 0; i < 8; i++) {
    c.fillStyle = i % 2 ? '#fff6e3' : awning;
    c.beginPath();
    c.moveTo(x + 4 + i * (w - 8) / 8, wallY + 2); c.lineTo(x + 4 + (i + 1) * (w - 8) / 8, wallY + 2);
    c.lineTo(x - 4 + (i + 1) * (w - 8) / 8, wallY + 24); c.lineTo(x - 4 + i * (w - 8) / 8, wallY + 24);
    c.closePath(); c.fill();
  }
  // tiled roof with ridge and eave shadow
  c.fillStyle = roofColor;
  c.beginPath(); c.moveTo(x - 14, wallY + 4); c.lineTo(x + 22, top); c.lineTo(x + w - 22, top);
  c.lineTo(x + w + 14, wallY + 4); c.closePath(); c.fill();
  c.strokeStyle = INK; c.lineWidth = 3.5; c.stroke();
  c.strokeStyle = 'rgba(255,255,255,0.30)'; c.lineWidth = 3;
  for (let i = 1; i < 5; i++) {
    const t = i / 5, y = top + (wallY + 4 - top) * t;
    c.beginPath(); c.moveTo(x - 14 + 36 * (1 - t), y); c.lineTo(x + w + 14 - 36 * (1 - t), y); c.stroke();
  }
  c.fillStyle = 'rgba(255,255,255,0.35)'; rr(c, x + 18, top - 7, w - 36, 13, 6); c.fill();
  if (sign) {
    c.fillStyle = '#fff6e3'; rr(c, x + w / 2 - 44, wallY - 2, 88, 26, 6); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.5; rr(c, x + w / 2 - 44, wallY - 2, 88, 26, 6); c.stroke();
    txt(c, sign, x + w / 2, wallY + 12, 19, INK, 'center');
  }
}

function drawTree(c, tx, ty, s, night) {
  const x = gx(tx), y = gy(ty);
  // long dusk shadow raking right
  c.fillStyle = 'rgba(28,26,58,0.30)';
  c.beginPath(); c.moveTo(x - 12 * s, y); c.lineTo(x + 150 * s, y + 34 * s);
  c.lineTo(x + 168 * s, y + 52 * s); c.lineTo(x + 10 * s, y + 10 * s); c.closePath(); c.fill();
  ellipse(c, x, y + 4, 46 * s, 11 * s, 'rgba(24,18,40,0.35)');
  c.strokeStyle = '#4a3423'; c.lineCap = 'round';
  c.lineWidth = 17 * s; c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo(x - 8 * s, y - 52 * s, x - 26 * s, y - 84 * s); c.stroke();
  c.lineWidth = 12 * s; c.beginPath(); c.moveTo(x, y - 18 * s); c.quadraticCurveTo(x + 24 * s, y - 56 * s, x + 44 * s, y - 78 * s); c.stroke();
  c.lineWidth = 9 * s; c.beginPath(); c.moveTo(x, y - 26 * s); c.quadraticCurveTo(x + 2 * s, y - 70 * s, x - 2 * s, y - 102 * s); c.stroke();
  const blobs = [[-44, -104, 47], [0, -128, 56], [48, -102, 46], [-16, -88, 42], [28, -84, 40]];
  for (const [bx, by, br] of blobs) {
    ellipse(c, x + bx * s, y + by * s, br * s, br * 0.78 * s, night ? '#2e4a3e' : '#3f6b3a');
    ellipse(c, x + (bx - 12) * s, y + (by - 13) * s, br * 0.62 * s, br * 0.45 * s, night ? '#3a5c4a' : '#55824a');
  }
  // persimmons
  for (let i = 0; i < 26; i++) {
    const a = rnd() * 6.28, r = rnd() * 62 * s;
    const fx = x + Math.cos(a) * r, fy = y - 104 * s + Math.sin(a) * r * 0.62;
    ellipse(c, fx, fy, 6.4 * s, 6.4 * s, '#f07d1e');
    ellipse(c, fx - 2 * s, fy - 2 * s, 2.2 * s, 2.2 * s, '#ffc46a');
  }
}

function drawProp(c, kind, px, py, s = 1) {
  const x = gx(px), y = gy(py);
  ellipse(c, x + 8 * s, y + 4, 40 * s, 9 * s, 'rgba(24,18,40,0.32)');
  c.lineWidth = 3; c.strokeStyle = INK;
  if (kind === 'crates') {
    for (const [ox, oy, w2] of [[-34, -46, 62], [16, -38, 52], [-8, -88, 56]]) {
      c.fillStyle = '#b07a42'; c.fillRect(x + ox * s, y + oy * s, w2 * s, 44 * s);
      c.strokeRect(x + ox * s, y + oy * s, w2 * s, 44 * s);
      c.strokeStyle = 'rgba(90,54,26,0.8)'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(x + ox * s, y + (oy + 15) * s); c.lineTo(x + (ox + w2) * s, y + (oy + 15) * s);
      c.moveTo(x + ox * s, y + (oy + 30) * s); c.lineTo(x + (ox + w2) * s, y + (oy + 30) * s); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 3;
    }
    for (let i = 0; i < 7; i++) ellipse(c, x + (-2 + i * 8) * s, y - 92 * s, 6 * s, 6 * s, '#f07d1e');
  } else if (kind === 'barrels') {
    for (const ox of [-26, 14]) {
      c.fillStyle = '#8a5a34'; rr(c, x + ox * s, y - 58 * s, 42 * s, 58 * s, 12 * s); c.fill(); c.stroke();
      c.strokeStyle = '#4a3423'; c.lineWidth = 4;
      for (const hy of [-46, -28, -11]) { c.beginPath(); c.moveTo(x + ox * s, y + hy * s); c.lineTo(x + (ox + 42) * s, y + hy * s); c.stroke(); }
      ellipse(c, x + (ox + 21) * s, y - 58 * s, 20 * s, 6 * s, '#c99a63');
      c.strokeStyle = INK; c.lineWidth = 3;
    }
  } else if (kind === 'cart') {
    c.fillStyle = '#e8c96a'; rr(c, x - 52 * s, y - 66 * s, 104 * s, 44 * s, 16 * s); c.fill(); c.stroke();
    c.strokeStyle = 'rgba(160,120,40,0.85)'; c.lineWidth = 2.6;
    for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(x + (-46 + i * 12) * s, y - 62 * s); c.lineTo(x + (-38 + i * 12) * s, y - 28 * s); c.stroke(); }
    c.fillStyle = '#7a4a2a'; c.fillRect(x - 56 * s, y - 28 * s, 112 * s, 10 * s);
    for (const ox of [-36, 36]) {
      ellipse(c, x + ox * s, y - 8 * s, 17 * s, 17 * s, '#5a3a22');
      ellipse(c, x + ox * s, y - 8 * s, 7 * s, 7 * s, '#c99a63');
    }
  } else if (kind === 'sacks') {
    for (const [ox, oy] of [[-30, -34], [8, -40], [-12, -72]]) {
      c.fillStyle = '#d8c49a'; c.beginPath();
      c.ellipse(x + ox * s, y + oy * s, 27 * s, 24 * s, 0, 0, 7); c.fill(); c.stroke();
      c.strokeStyle = 'rgba(130,104,64,0.8)'; c.lineWidth = 2.4;
      c.beginPath(); c.moveTo(x + (ox - 14) * s, y + (oy - 12) * s); c.lineTo(x + (ox + 14) * s, y + (oy - 12) * s); c.stroke();
      c.strokeStyle = INK; c.lineWidth = 3;
    }
  } else if (kind === 'bamboo') {
    for (let i = 0; i < 7; i++) {
      const bx = x + (-42 + i * 14) * s;
      c.fillStyle = i % 2 ? '#5a8a4a' : '#6b9a55';
      c.fillRect(bx, y - 92 * s, 10 * s, 92 * s); c.strokeRect(bx, y - 92 * s, 10 * s, 92 * s);
      c.fillStyle = '#3f6b3a'; c.fillRect(bx, y - 62 * s, 10 * s, 4 * s); c.fillRect(bx, y - 32 * s, 10 * s, 4 * s);
    }
  } else if (kind === 'woodpile') {
    for (let row = 0; row < 3; row++) for (let i = 0; i < 4 - (row === 2 ? 1 : 0); i++) {
      const lx = x + (-40 + i * 26 + row * 12) * s, ly = y - (14 + row * 22) * s;
      ellipse(c, lx, ly, 14 * s, 12 * s, '#c99a63'); c.beginPath(); c.ellipse(lx, ly, 14 * s, 12 * s, 0, 0, 7); c.stroke();
      ellipse(c, lx, ly, 7 * s, 6 * s, '#a87c4c');
    }
  } else if (kind === 'ladder') {
    c.strokeStyle = '#7a4a2a'; c.lineWidth = 6 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 18 * s, y); c.lineTo(x + 8 * s, y - 104 * s);
    c.moveTo(x + 16 * s, y); c.lineTo(x + 42 * s, y - 104 * s); c.stroke();
    c.lineWidth = 4.4 * s;
    for (let i = 1; i < 6; i++) {
      const t = i / 6;
      c.beginPath(); c.moveTo(x + (-18 + 26 * t) * s, y - 104 * t * s);
      c.lineTo(x + (16 + 26 * t) * s, y - 104 * t * s); c.stroke();
    }
  }
}

function drawLamp(c, px, py, lit = true, s = 1) {
  const x = gx(px), y = gy(py);
  if (lit) {
    const glow = c.createRadialGradient(x, y - 58 * s, 6, x, y - 58 * s, 120 * s);
    glow.addColorStop(0, 'rgba(255,206,110,0.55)'); glow.addColorStop(1, 'rgba(255,206,110,0)');
    c.fillStyle = glow; c.beginPath(); c.arc(x, y - 58 * s, 120 * s, 0, 7); c.fill();
  }
  ellipse(c, x + 6, y + 3, 30 * s, 8 * s, 'rgba(24,18,40,0.35)');
  c.fillStyle = '#8d8578'; c.fillRect(x - 8 * s, y - 44 * s, 16 * s, 44 * s);
  c.strokeStyle = INK; c.lineWidth = 2.6; c.strokeRect(x - 8 * s, y - 44 * s, 16 * s, 44 * s);
  c.fillStyle = lit ? '#ffd98a' : '#5a5a66';
  rr(c, x - 17 * s, y - 76 * s, 34 * s, 34 * s, 6 * s); c.fill(); c.stroke();
  c.fillStyle = '#6b6357';
  c.beginPath(); c.moveTo(x - 26 * s, y - 74 * s); c.lineTo(x, y - 98 * s); c.lineTo(x + 26 * s, y - 74 * s);
  c.closePath(); c.fill(); c.stroke();
  ellipse(c, x, y - 102 * s, 6 * s, 6 * s, '#8d8578');
  if (!lit) txt(c, '💨', x + 16 * s, y - 88 * s, 22 * s, '#fff', 'center');
}

// Chunky animal warden / hero with face, hat and tool.
function drawAnimal(c, px, py, s, o) {
  const x = gx(px), y = gy(py), f = o.facing || 1;
  ellipse(c, x + 6 * s, y + 3, 34 * s, 9 * s, 'rgba(24,18,40,0.38)');
  c.lineWidth = 3.2 * s; c.strokeStyle = INK; c.lineJoin = 'round';
  // tail
  if (o.tail) {
    c.strokeStyle = o.tailColor || '#8a6a4a'; c.lineWidth = 13 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 20 * f * s, y - 22 * s);
    c.quadraticCurveTo(x - 52 * f * s, y - 34 * s, x - 46 * f * s, y - 62 * s); c.stroke();
    c.strokeStyle = 'rgba(36,26,46,0.55)'; c.lineWidth = 13 * s;
    c.beginPath(); c.moveTo(x - 50 * f * s, y - 48 * s); c.lineTo(x - 46 * f * s, y - 62 * s); c.stroke();
    c.strokeStyle = INK; c.lineWidth = 3.2 * s;
  }
  // feet
  ellipse(c, x - 13 * s, y - 2 * s, 12 * s, 6 * s, '#3a2c22');
  ellipse(c, x + 15 * s, y - 2 * s, 12 * s, 6 * s, '#3a2c22');
  // coat body
  c.fillStyle = o.coat;
  c.beginPath();
  c.moveTo(x - 27 * s, y - 6 * s);
  c.quadraticCurveTo(x - 31 * s, y - 52 * s, x - 15 * s, y - 66 * s);
  c.lineTo(x + 15 * s, y - 66 * s);
  c.quadraticCurveTo(x + 31 * s, y - 52 * s, x + 27 * s, y - 6 * s);
  c.closePath(); c.fill(); c.stroke();
  ellipse(c, x, y - 30 * s, 15 * s, 20 * s, o.belly || 'rgba(255,246,227,0.9)');
  c.fillStyle = '#ffca6a';
  for (const by of [-56, -44]) ellipse(c, x + 13 * s, y + by * s, 3.2 * s, 3.2 * s, '#ffca6a');
  // arms + tool
  c.strokeStyle = o.coat; c.lineWidth = 12 * s; c.lineCap = 'round';
  c.beginPath(); c.moveTo(x - 22 * s, y - 56 * s); c.lineTo(x - 36 * s, y - 30 * s); c.stroke();
  c.beginPath(); c.moveTo(x + 22 * s, y - 56 * s); c.lineTo(x + 38 * f * s, y - 40 * s); c.stroke();
  ellipse(c, x + 40 * f * s, y - 39 * s, 7 * s, 7 * s, o.skin);
  if (o.tool === 'net') {
    c.strokeStyle = '#7a4a2a'; c.lineWidth = 5 * s;
    c.beginPath(); c.moveTo(x + 40 * f * s, y - 39 * s); c.lineTo(x + 66 * f * s, y - 72 * s); c.stroke();
    c.strokeStyle = '#e8e2d0'; c.lineWidth = 3.4 * s;
    c.beginPath(); c.ellipse(x + 76 * f * s, y - 82 * s, 19 * s, 24 * s, 0.5 * f, 0, 7); c.stroke();
    c.strokeStyle = 'rgba(232,226,208,0.65)'; c.lineWidth = 1.8 * s;
    for (let i = -1; i < 2; i++) {
      c.beginPath(); c.moveTo(x + (62 + i * 12) * f * s, y - 100 * s); c.lineTo(x + (90 + i * 12) * f * s, y - 64 * s); c.stroke();
    }
  } else if (o.tool === 'broom') {
    c.strokeStyle = '#7a4a2a'; c.lineWidth = 5 * s;
    c.beginPath(); c.moveTo(x + 40 * f * s, y - 39 * s); c.lineTo(x + 58 * f * s, y - 6 * s); c.stroke();
    c.fillStyle = '#e8c96a';
    c.beginPath(); c.moveTo(x + 50 * f * s, y - 16 * s); c.lineTo(x + 72 * f * s, y - 14 * s);
    c.lineTo(x + 76 * f * s, y + 2 * s); c.lineTo(x + 48 * f * s, y + 2 * s); c.closePath(); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.4 * s; c.stroke();
  } else if (o.tool === 'spyglass') {
    c.fillStyle = '#c9973c'; rr(c, x + 30 * f * s - 4, y - 92 * s, 40 * s, 13 * s, 6 * s); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.6 * s; rr(c, x + 30 * f * s - 4, y - 92 * s, 40 * s, 13 * s, 6 * s); c.stroke();
  } else if (o.tool === 'bell') {
    ellipse(c, x + 44 * f * s, y - 34 * s, 11 * s, 13 * s, '#f5c33c');
    c.strokeStyle = INK; c.lineWidth = 2.4 * s;
    c.beginPath(); c.ellipse(x + 44 * f * s, y - 34 * s, 11 * s, 13 * s, 0, 0, 7); c.stroke();
  } else if (o.tool === 'satchel') {
    c.fillStyle = '#7a4a2a'; rr(c, x - 40 * s, y - 48 * s, 30 * s, 34 * s, 7 * s); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.6 * s; rr(c, x - 40 * s, y - 48 * s, 30 * s, 34 * s, 7 * s); c.stroke();
    ellipse(c, x - 25 * s, y - 50 * s, 8 * s, 8 * s, '#f5a81e');
    ellipse(c, x - 28 * s, y - 53 * s, 2.6 * s, 2.6 * s, '#ffe9a8');
  }
  // head
  const hy = y - 88 * s;
  if (o.species === 'owl') {
    ellipse(c, x - 17 * s, hy - 20 * s, 8 * s, 14 * s, o.coat);
    ellipse(c, x + 17 * s, hy - 20 * s, 8 * s, 14 * s, o.coat);
  } else if (o.species === 'crane') {
    c.strokeStyle = o.skin; c.lineWidth = 11 * s;
    c.beginPath(); c.moveTo(x, y - 62 * s); c.quadraticCurveTo(x + 10 * f * s, hy + 6 * s, x + 8 * f * s, hy - 6 * s); c.stroke();
  } else {
    ellipse(c, x - 19 * s, hy - 17 * s, 10 * s, 10 * s, o.skin);
    ellipse(c, x + 19 * s, hy - 17 * s, 10 * s, 10 * s, o.skin);
    ellipse(c, x - 19 * s, hy - 17 * s, 5 * s, 5 * s, '#e8a58c');
    ellipse(c, x + 19 * s, hy - 17 * s, 5 * s, 5 * s, '#e8a58c');
  }
  ellipse(c, x, hy, 26 * s, 24 * s, o.skin);
  c.strokeStyle = INK; c.lineWidth = 3.2 * s;
  c.beginPath(); c.ellipse(x, hy, 26 * s, 24 * s, 0, 0, 7); c.stroke();
  if (o.species === 'tanuki') {  // mask stripe
    c.fillStyle = 'rgba(58,40,28,0.88)';
    c.beginPath(); c.ellipse(x, hy - 3 * s, 23 * s, 8 * s, 0, 0, 7); c.fill();
  }
  if (o.species === 'boar') {
    ellipse(c, x + 14 * f * s, hy + 8 * s, 13 * s, 10 * s, '#e88a7a');
    ellipse(c, x + 10 * f * s, hy + 8 * s, 2.6 * s, 3.6 * s, '#8a3a34');
    ellipse(c, x + 19 * f * s, hy + 8 * s, 2.6 * s, 3.6 * s, '#8a3a34');
    c.fillStyle = '#fff6e3';
    c.beginPath(); c.moveTo(x + 2 * f * s, hy + 14 * s); c.lineTo(x + 8 * f * s, hy + 2 * s); c.lineTo(x + 13 * f * s, hy + 14 * s); c.closePath(); c.fill();
  }
  if (o.species === 'owl' || o.species === 'crane') {
    c.fillStyle = '#f5a81e';
    c.beginPath(); c.moveTo(x + 4 * f * s, hy + 2 * s); c.lineTo(x + 30 * f * s, hy + 8 * s);
    c.lineTo(x + 4 * f * s, hy + 13 * s); c.closePath(); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.2 * s; c.stroke();
  }
  if (o.species === 'badger') {
    c.fillStyle = '#3a3a44';
    c.beginPath(); c.ellipse(x, hy - 8 * s, 25 * s, 11 * s, 0, Math.PI, 7); c.fill();
    ellipse(c, x + 15 * f * s, hy + 9 * s, 8 * s, 6 * s, '#e8a58c');
  }
  // eyes — looking where the cone points
  for (const ex of [-10, 10]) {
    ellipse(c, x + (ex + 4 * f) * s, hy - 4 * s, 5.2 * s, 6 * s, '#ffffff');
    ellipse(c, x + (ex + 6.4 * f) * s, hy - 4 * s, 2.7 * s, 3.2 * s, INK);
  }
  if (o.species === 'tanuki') {  // white eye rings over mask
    c.strokeStyle = '#fff6e3'; c.lineWidth = 2.6 * s;
    for (const ex of [-10, 10]) { c.beginPath(); c.ellipse(x + (ex + 4 * f) * s, hy - 4 * s, 6.8 * s, 7.6 * s, 0, 0, 7); c.stroke(); }
  }
  // mouth
  c.strokeStyle = INK; c.lineWidth = 2.6 * s;
  c.beginPath(); c.arc(x + 6 * f * s, hy + 10 * s, 6 * s, 0.15 * Math.PI, 0.85 * Math.PI); c.stroke();
  // hats
  if (o.hat === 'tricorn') {
    c.fillStyle = '#2c2438';
    c.beginPath(); c.ellipse(x, hy - 20 * s, 34 * s, 12 * s, 0, 0, 7); c.fill(); c.stroke();
    c.beginPath(); c.ellipse(x, hy - 28 * s, 19 * s, 13 * s, 0, Math.PI, 7); c.fill(); c.stroke();
    ellipse(c, x + 20 * s, hy - 24 * s, 5 * s, 5 * s, '#f5c33c');
  } else if (o.hat === 'hood') {
    c.strokeStyle = o.coat; c.lineWidth = 10 * s;
    c.beginPath(); c.arc(x, hy - 2 * s, 27 * s, Math.PI * 0.95, Math.PI * 2.05); c.stroke();
  } else if (o.hat === 'flatcap') {
    c.fillStyle = '#4a5a3a';
    c.beginPath(); c.ellipse(x, hy - 19 * s, 27 * s, 11 * s, 0, Math.PI, 7); c.fill(); c.stroke();
    ellipse(c, x + 26 * f * s, hy - 17 * s, 13 * s, 5 * s, '#4a5a3a');
  } else if (o.hat === 'straw') {
    ellipse(c, x, hy - 18 * s, 38 * s, 9 * s, '#e8c96a');
    c.strokeStyle = INK; c.lineWidth = 2.6 * s;
    c.beginPath(); c.ellipse(x, hy - 18 * s, 38 * s, 9 * s, 0, 0, 7); c.stroke();
    c.fillStyle = '#d8b455'; c.beginPath(); c.ellipse(x, hy - 21 * s, 18 * s, 10 * s, 0, Math.PI, 7); c.fill();
  } else if (o.hat === 'leaf') {
    c.fillStyle = '#4a8a3f';
    c.beginPath(); c.ellipse(x - 4 * s, hy - 27 * s, 24 * s, 10 * s, -0.35, 0, 7); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.4 * s; c.stroke();
    c.strokeStyle = '#2e5c28'; c.lineWidth = 2 * s;
    c.beginPath(); c.moveTo(x - 24 * s, hy - 20 * s); c.lineTo(x + 16 * s, hy - 34 * s); c.stroke();
  }
  if (o.scarf) {
    c.strokeStyle = '#d92b1f'; c.lineWidth = 11 * s; c.lineCap = 'round';
    c.beginPath(); c.moveTo(x - 14 * s, hy + 22 * s);
    c.quadraticCurveTo(x - 44 * f * s, hy + 16 * s, x - 58 * f * s, hy + 34 * s); c.stroke();
    c.fillStyle = '#d92b1f'; rr(c, x - 20 * s, hy + 15 * s, 40 * s, 13 * s, 6 * s); c.fill();
  }
  if (o.bubble) {
    const bx = x + 38 * s, by = hy - 52 * s;
    ellipse(c, bx, by, 21 * s, 21 * s, '#fff6e3');
    c.strokeStyle = INK; c.lineWidth = 3 * s;
    c.beginPath(); c.arc(bx, by, 21 * s, 0, 7); c.stroke();
    txt(c, o.bubble, bx, by + 1, 27 * s, o.bubble === '!' ? RED : INK, 'center');
  }
}

function drawCone(c, px, py, dir, len, half, hot) {
  const x = gx(px), y = gy(py) - 62;
  c.save();
  c.beginPath(); c.rect(SCENE.x, SCENE.y, SCENE.w, SCENE.h); c.clip();
  const grad = c.createRadialGradient(x, y, 10, x, y, len);
  grad.addColorStop(0, hot ? 'rgba(240,44,28,0.64)' : 'rgba(240,140,36,0.32)');
  grad.addColorStop(1, hot ? 'rgba(217,43,31,0.44)' : 'rgba(240,160,50,0.20)');
  c.fillStyle = grad;
  c.beginPath(); c.moveTo(x, y);
  c.arc(x, y, len, dir - half, dir + half); c.closePath(); c.fill();
  c.strokeStyle = hot ? 'rgba(160,18,10,0.85)' : 'rgba(190,90,16,0.8)';
  c.lineWidth = 3; c.stroke();
  c.restore();
}

function chip(c, s, cx, cy, fill = '#fff6e3', color = INK, size = 24) {
  c.font = `800 ${size}px Arial, Helvetica, sans-serif`;
  const w = c.measureText(s).width + 30;
  c.fillStyle = 'rgba(24,18,40,0.35)'; rr(c, cx - w / 2 + 4, cy - size * 0.78 + 5, w, size * 1.56, 11); c.fill();
  c.fillStyle = fill; rr(c, cx - w / 2, cy - size * 0.78, w, size * 1.56, 11); c.fill();
  c.strokeStyle = INK; c.lineWidth = 2.8; rr(c, cx - w / 2, cy - size * 0.78, w, size * 1.56, 11); c.stroke();
  txt(c, s, cx, cy + 1, size, color, 'center');
  return w;
}

// The hero's long shadow + the ghost where the warden thinks she is.
function drawLongShadow(c, hx, hy, tipx, tipy) {
  const x = gx(hx), y = gy(hy), tx = gx(tipx), ty = gy(tipy);
  c.fillStyle = 'rgba(22,18,54,0.66)';
  c.beginPath();
  c.moveTo(x - 16, y - 4); c.lineTo(tx - 26, ty + 2); c.lineTo(tx + 30, ty + 8);
  c.lineTo(x + 18, y + 4); c.closePath(); c.fill();
  c.strokeStyle = 'rgba(255,246,227,0.75)'; c.lineWidth = 2.6; c.setLineDash([8, 6]); c.stroke(); c.setLineDash([]);
  // ghost silhouette at the tip
  c.save(); c.globalAlpha = 0.82;
  ellipse(c, tx, ty - 38, 28, 35, '#cfe4fb');
  ellipse(c, tx, ty - 84, 23, 22, '#cfe4fb');
  ellipse(c, tx - 15, ty - 92, 8, 8, '#bcd6f2');
  ellipse(c, tx + 15, ty - 92, 8, 8, '#bcd6f2');
  c.strokeStyle = '#ffffff'; c.lineWidth = 3; c.setLineDash([7, 6]);
  c.beginPath(); c.ellipse(tx, ty - 46, 34, 56, 0, 0, 7); c.stroke();
  c.restore();
}

function topBar(c, level, purse, timer) {
  c.fillStyle = '#241a2e'; c.fillRect(0, 0, W, 62);
  txt(c, 'SHADOW ARRIVES FIRST', 20, 32, 26, CREAM);
  c.fillStyle = '#3f6b3a'; rr(c, 396, 10, 428, 42, 21); c.fill();
  txt(c, '336 NIGHTS · 1,008 MEDALS · 18 WARDENS', 610, 32, 22, '#ffffff', 'center');
  txt(c, `LV ${level}/336  $${purse}  ⏱${timer}s`, 1262, 32, 25, '#ffca6a', 'right');
}

function headlineBand(c, s, fill = RED) {
  c.fillStyle = fill; c.fillRect(0, 62, W, 58);
  txt(c, s, W / 2, 92, 40, '#ffffff', 'center');
}

function pricedCards(c, cards) {
  cards.forEach((card, i) => {
    const x = 24 + i * 420, y = 634, w = 392, h = 96;
    c.fillStyle = i === 0 ? '#fff3d6' : '#f4ecd9'; rr(c, x, y, w, h, 14); c.fill();
    c.strokeStyle = i === 0 ? RED : INK; c.lineWidth = i === 0 ? 4.5 : 3;
    rr(c, x, y, w, h, 14); c.stroke();
    txt(c, `${card.key}  ${card.name}`, x + 20, y + 27, 27, INK);
    txt(c, `−$${card.cost}`, x + w - 18, y + 27, 29, RED, 'right');
    txt(c, card.line, x + 20, y + 59, 20, '#4a3a2e', 'left', 700);
    txt(c, card.warn, x + 20, y + 82, 19, '#8a6a4a', 'left', 700);
  });
}

function forecastStrip(c, forecast) {
  c.fillStyle = '#241a2e'; c.fillRect(0, 742, W, 58);
  txt(c, forecast, 20, 772, 22.5, '#ffca6a');
  txt(c, 'WASD · Shift · 1/2/3 · R', 1262, 772, 20, CREAM, 'right', 700);
}

const CARDS = [
  { key: '1', name: 'DASH NOW', cost: 50, line: 'cross in 2.4s · shadow +18% longer', warn: 'blind dash fills suspicion 1.8×' },
  { key: '2', name: 'DOUSE LAMP', cost: 70, line: 'shadow shrinks to feet · 9s', warn: 'smoke +3 — Fen the sniffer follows it' },
  { key: '3', name: 'WAIT FOR MOON', cost: 96, line: 'Boro cools 82% → 21%', warn: 'toll grows $9 every wait' },
];

// One painted orchard. `v` picks the moment: cover / recovery / live.
export function drawOrchard(c, v) {
  seed = v.seed || 7;
  c.fillStyle = '#e9dfc8'; c.fillRect(0, 0, W, H);
  topBar(c, v.level, v.purse, v.timer);
  headlineBand(c, v.headline, v.headlineColor);
  c.save();
  c.beginPath(); c.rect(SCENE.x, SCENE.y, SCENE.w, SCENE.h); c.clip();
  drawSkyAndGround(c, v.night);
  drawBuilding(c, 1.2, 6.4, '#a83a2c', '#2e7a8a', '🍊 TEA');
  drawBuilding(c, 12.6, 6.8, '#2e6b6b', '#c96a1e', 'PERSIMMONS');
  drawBuilding(c, 22.4, 5.6, '#6b4a8a', '#b5342c', '🍵 STALL');
  drawTree(c, 9.6, 6.4, 0.92, v.night);
  drawTree(c, 20.6, 6.0, 0.85, v.night);
  drawTree(c, 27.8, 10.6, 1.0, v.night);
  drawTree(c, 6.2, 13.8, 1.05, v.night);
  drawTree(c, 16.4, 17.4, 0.95, v.night);
  drawProp(c, 'bamboo', 11.4, 9.6, 0.95);
  drawProp(c, 'crates', 24.6, 16.8, 1.0);
  drawProp(c, 'barrels', 18.9, 11.2, 0.95);
  drawProp(c, 'cart', 13.2, 15.9, 1.0);
  drawProp(c, 'sacks', 3.2, 10.8, 0.95);
  drawProp(c, 'woodpile', 29.6, 17.6, 0.95);
  drawProp(c, 'ladder', 7.4, 13.6, 0.95);
  // interior stone walls with door gaps — rooms the shadow must
  // round before the body does; tall cover, blocks cones + shadow
  for (const [wx, wy, ww] of [[0.4, 11.9, 8.6], [11.2, 11.9, 7.4], [20.6, 11.9, 5.2],
                              [14.8, 3.2, 0.55], [14.8, 8.6, 0.55]]) {
    const horiz = ww > 1;
    c.fillStyle = '#8d8578';
    c.fillRect(gx(wx), gy(wy), horiz ? ww / 32 * SCENE.w : 16, horiz ? 16 : 2.6 / 20 * SCENE.h);
    c.fillStyle = '#6f675a';
    c.fillRect(gx(wx), gy(wy), horiz ? ww / 32 * SCENE.w : 16, 5);
    c.strokeStyle = INK; c.lineWidth = 2.5;
    c.strokeRect(gx(wx), gy(wy), horiz ? ww / 32 * SCENE.w : 16, horiz ? 16 : 2.6 / 20 * SCENE.h);
  }
  chip(c, 'DOOR', gx(19.6), gy(11.15), '#fff7e0', INK, 17);
  chip(c, 'DOOR', gx(10.15), gy(11.15), '#fff7e0', INK, 17);
  // cones under characters, solid to the board edges
  for (const w of v.wardens) drawCone(c, w.x, w.y, w.dir, w.len || 430, w.half || 0.58, w.hot);
  drawLamp(c, 8.2, 11.4, v.lampLit !== false, 1.05);
  drawLamp(c, 23.4, 7.6, true, 0.95);
  drawLamp(c, 28.6, 15.2, true, 0.9);
  drawLongShadow(c, v.hero.x, v.hero.y, v.tip.x, v.tip.y);
  // hero — large, centre of the decision
  drawAnimal(c, v.hero.x, v.hero.y, 1.42, {
    species: 'tanuki', coat: '#5a7a4a', skin: '#d8b490', hat: 'leaf',
    tool: 'satchel', tail: true, tailColor: '#8a6a4a', scarf: true, facing: 1,
    belly: '#f3e2c2',
  });
  for (const w of v.wardens)
    drawAnimal(c, w.x, w.y, w.s || 1.12, w);
  c.restore();
  c.strokeStyle = INK; c.lineWidth = 4; c.strokeRect(SCENE.x, SCENE.y, SCENE.w, SCENE.h);
  drawWallAndGate(c);
  // callouts — per-warden state timers on the cover
  for (const call of v.calls) chip(c, call.s, gx(call.x), gy(call.y), call.fill, call.color, call.size || 24);
  if (v.nearMiss) chip(c, v.nearMiss, gx(9.3), gy(1.02), RED, '#ffffff', 24);
  pricedCards(c, v.cards || CARDS);
  forecastStrip(c, v.forecast);
}

export function coverState() {
  return {
    seed: 11, level: 187, purse: 1240, timer: 42,
    headline: 'DASH IN 2.4s — OR BORO READS YOUR SHADOW, $1,180 GONE',
    hero: { x: 11.6, y: 13.1 }, tip: { x: 18.6, y: 14.0 },
    nearMiss: 'NEAR MISS! BORO 82% → 41% — SHADE COOLED HIM',
    wardens: [
      { x: 21.6, y: 13.1, dir: Math.PI * 0.98, len: 470, half: 0.5, hot: true,
        species: 'boar', coat: '#b5342c', skin: '#e8a58c', hat: 'tricorn', tool: 'net', facing: -1, bubble: '!', s: 1.34 },
      { x: 16.9, y: 6.9, dir: Math.PI * 0.34, len: 285, half: 0.44, hot: false,
        species: 'owl', coat: '#3d4a7a', skin: '#d9c9a8', hat: 'hood', tool: 'spyglass', facing: 1, bubble: '?', s: 1.05 },
      { x: 4.6, y: 9.4, dir: Math.PI * 0.06, len: 305, half: 0.56, hot: false,
        species: 'badger', coat: '#4a6b4f', skin: '#cfd4d6', hat: 'flatcap', tool: 'broom', facing: 1, s: 1.08 },
      { x: 28.0, y: 13.8, dir: Math.PI * 1.12, len: 270, half: 0.48, hot: false,
        species: 'crane', coat: '#7a5aa0', skin: '#f2ead8', hat: 'straw', tool: 'bell', facing: -1, bubble: 'Z', s: 1.08 },
    ],
    calls: [
      { s: 'BORO READS YOUR SHADOW · NET 2.4s · 82%', x: 20.4, y: 7.0, fill: '#ffe3de', size: 25 },
      { s: 'HE THINKS YOU ARE HERE', x: 19.2, y: 10.45, fill: '#dbeafe', size: 22 },
      { s: 'SABLE TURNS IN 3.8s', x: 16.9, y: 4.2, size: 23 },
      { s: 'MISO HEARD LEAVES · 1.9s', x: 5.4, y: 6.7, size: 23 },
      { s: 'PELL DOZES · WAKES 5.1s', x: 26.5, y: 8.85, size: 23 },
      { s: 'YOU · 41% SEEN · 🍊 $1,180', x: 11.2, y: 9.55, fill: '#241a2e', color: '#ffca6a', size: 24 },
    ],
    forecast: 'NEXT: lamp swings west in 1.6s — shadow shortens · Sable turns 3.8s',
  };
}

export function recoveryState() {
  const v = coverState();
  return { ...v, seed: 23, night: true, level: 188, purse: 1190, timer: 31,
    headline: 'BREAK THE LINE — SHADE COOLS YOU 82% → 21%', headlineColor: '#2e6b6b',
    hero: { x: 6.4, y: 14.6 }, tip: { x: 9.8, y: 15.3 }, lampLit: false,
    nearMiss: 'LAMP DOUSED −$70 · SHADOW AT YOUR FEET · SMOKE +3',
    calls: [
      { s: 'BORO SEARCHES THE GHOST · GIVES UP 3.1s', x: 19.8, y: 7.0, fill: '#ffe3de', size: 25 },
      { s: 'HE THINKS YOU ARE HERE', x: 19.2, y: 10.45, fill: '#dbeafe', size: 22 },
      { s: 'SABLE TURNS IN 1.4s', x: 16.9, y: 4.35, size: 23 },
      { s: 'MISO SWEEPS · 2.6s', x: 5.4, y: 6.7, size: 23 },
      { s: 'PELL DOZES · WAKES 2.2s', x: 26.5, y: 8.85, size: 23 },
      { s: 'YOU · 21% SEEN · IN TREE SHADE', x: 7.2, y: 11.2, fill: '#241a2e', color: '#8fe3a8', size: 24 },
    ],
    forecast: 'NEXT: moon clears the roof in 4.0s — shadows pool short · Boro gives up in 3.1s',
  };
}

export function gateState() {
  const v = coverState();
  return { ...v, seed: 41, night: true, level: 251, purse: 2370, timer: 58,
    headline: 'GATE IN 3.1s — PELL WAKES IN 2.8s, $1,180 ON YOUR BACK',
    hero: { x: 25.4, y: 15.6 }, tip: { x: 29.8, y: 16.4 }, lampLit: true,
    nearMiss: 'LOOT LIFTED +$1,180 · PEAK 63% · UNSEEN S STILL ALIVE',
    wardens: [
      { x: 18.2, y: 15.9, dir: Math.PI * 0.02, len: 430, half: 0.5, hot: true,
        species: 'boar', coat: '#b5342c', skin: '#e8a58c', hat: 'tricorn', tool: 'net', facing: 1, bubble: '!', s: 1.3 },
      { x: 12.4, y: 6.2, dir: Math.PI * 0.42, len: 285, half: 0.44, hot: false,
        species: 'owl', coat: '#3d4a7a', skin: '#d9c9a8', hat: 'hood', tool: 'spyglass', facing: 1, bubble: '?', s: 1.05 },
      { x: 7.8, y: 15.8, dir: Math.PI * 0.1, len: 305, half: 0.56, hot: false,
        species: 'badger', coat: '#4a6b4f', skin: '#cfd4d6', hat: 'flatcap', tool: 'broom', facing: 1, s: 1.08 },
      { x: 29.2, y: 10.2, dir: Math.PI * 0.72, len: 270, half: 0.48, hot: false,
        species: 'crane', coat: '#7a5aa0', skin: '#f2ead8', hat: 'straw', tool: 'bell', facing: -1, bubble: 'Z', s: 1.12 },
    ],
    calls: [
      { s: 'BORO CHASES YOUR SHADOW · 63%', x: 17.6, y: 9.6, fill: '#ffe3de', size: 25 },
      { s: 'EXIT GATE · 3.1s', x: 28.6, y: 5.6, fill: '#d9f2d0', size: 24 },
      { s: 'PELL WAKES 2.8s · BELL RINGS', x: 25.8, y: 7.6, size: 23 },
      { s: 'SABLE TURNS IN 2.1s', x: 12.4, y: 3.9, size: 23 },
      { s: 'YOU · 63% SEEN · 🍊 $1,180', x: 24.6, y: 12.6, fill: '#241a2e', color: '#ffca6a', size: 24 },
    ],
    forecast: 'NEXT: gate lamp swings east in 1.2s — shadow crosses the door first · dash −$50 or wait −$96',
  };
}

export function smokeState() {
  const v = coverState();
  return { ...v, seed: 57, night: true, level: 309, purse: 980, timer: 74,
    headline: 'DOUSED −$70 — BUT FEN SMELLS THE SMOKE, +3 A STEP',
    headlineColor: '#7a4a1e',
    hero: { x: 15.8, y: 14.8 }, tip: { x: 16.6, y: 15.2 }, lampLit: false,
    nearMiss: 'SHADOW AT YOUR FEET 9s · SMOKE TRAIL BETRAYS THE DOOR',
    wardens: [
      { x: 10.6, y: 15.4, dir: Math.PI * 0.04, len: 380, half: 0.46, hot: true,
        species: 'badger', coat: '#8a5a2c', skin: '#e8c9a8', hat: 'flatcap', tool: 'lantern', facing: 1, bubble: '!', s: 1.28 },
      { x: 21.8, y: 13.4, dir: Math.PI * 0.95, len: 430, half: 0.5, hot: true,
        species: 'boar', coat: '#b5342c', skin: '#e8a58c', hat: 'tricorn', tool: 'net', facing: -1, bubble: '?', s: 1.3 },
      { x: 16.9, y: 6.9, dir: Math.PI * 0.34, len: 285, half: 0.44, hot: false,
        species: 'owl', coat: '#3d4a7a', skin: '#d9c9a8', hat: 'hood', tool: 'spyglass', facing: 1, s: 1.05 },
      { x: 4.6, y: 9.4, dir: Math.PI * 0.06, len: 305, half: 0.56, hot: false,
        species: 'crane', coat: '#7a5aa0', skin: '#f2ead8', hat: 'straw', tool: 'bell', facing: 1, bubble: 'Z', s: 1.08 },
    ],
    calls: [
      { s: 'FEN THE SNIFFER FOLLOWS SMOKE · 58%', x: 11.4, y: 9.4, fill: '#ffe3de', size: 25 },
      { s: 'BORO GUARDS THE DOOR · NET 4.6s', x: 21.2, y: 8.2, fill: '#ffe3de', size: 24 },
      { s: 'SABLE TURNS IN 5.4s', x: 16.9, y: 4.2, size: 23 },
      { s: 'YOU · 58% SMELLED · NO SHADOW', x: 15.6, y: 11.4, fill: '#241a2e', color: '#ffca6a', size: 24 },
    ],
    forecast: 'NEXT: smoke clears in 6.0s — Fen loses the trail · relight throws your shadow 7 tiles',
  };
}

export function drawAlmanac(c, kinds, coverKinds) {
  seed = 31;
  c.fillStyle = '#f4ecd9'; c.fillRect(0, 0, W, H);
  c.fillStyle = '#241a2e'; c.fillRect(0, 0, W, 96);
  txt(c, '336', 36, 50, 76, '#ffca6a');
  txt(c, 'ORCHARD NIGHTS · 28 ORCHARDS × 12 NIGHTS', 252, 36, 32, CREAM);
  txt(c, '1,008 medals · 18 warden kinds · 18 cover kinds · patience bot cleared 336/336 unseen', 252, 72, 23, '#cbbf9f', 'left', 700);
  // 28 × 12 night grid, cleared nights filled
  for (let o = 0; o < 28; o++) for (let n = 0; n < 12; n++) {
    const x = 44 + o * 42.4, y = 126 + n * 21;
    const done = o * 12 + n < 187;
    c.fillStyle = done ? '#3f8a4a' : (o * 12 + n === 187 ? RED : '#d8cdb2');
    rr(c, x, y, 36, 16, 4); c.fill();
    if (done && n % 4 === 0) txt(c, '★', x + 18, y + 9, 12, '#ffe9a8', 'center');
  }
  txt(c, '● cleared 187   ● tonight: Woodpile Lane, night 8   ○ ahead — every night bot-verified unseen', 44, 398, 22, INK, 'left', 700);
  // warden roster — 18 kinds named
  txt(c, 'THE 18 WARDENS — each reads a shadow differently', 44, 442, 27, INK);
  kinds.forEach((k, i) => {
    const x = 44 + (i % 6) * 202, y = 470 + Math.floor(i / 6) * 62;
    c.fillStyle = '#fffaf0'; rr(c, x, y, 192, 52, 10); c.fill();
    c.strokeStyle = INK; c.lineWidth = 2.4; rr(c, x, y, 192, 52, 10); c.stroke();
    ellipse(c, x + 26, y + 26, 17, 17, k.coat);
    ellipse(c, x + 26, y + 22, 11, 10, k.skin);
    txt(c, k.name.toUpperCase(), x + 52, y + 17, 19, INK);
    txt(c, k.kind.replace(/^\w+ /, ''), x + 52, y + 38, 16.5, '#6b5a44', 'left', 700);
  });
  txt(c, 'COVER: ' + coverKinds.slice(0, 9).map(k => k.kind).join(' · '), 44, 672, 19.5, '#4a3a2e', 'left', 700);
  txt(c, coverKinds.slice(9).map(k => k.kind).join(' · '), 44, 696, 19.5, '#4a3a2e', 'left', 700);
  c.fillStyle = '#241a2e'; c.fillRect(0, 706, W, 94);
  txt(c, 'UNSEEN S — Boro peaked 82%, cooled to 21% in tree shade', 44, 738, 30, '#8fe3a8');
  txt(c, 'medals: unseen ★ · under par ★ · purse kept ★    saves: 187/336 $1,240 · 96/336 $860 · 12/336 $310', 44, 772, 21, CREAM, 'left', 700);
}

export function drawTitle(c) {
  const v = coverState();
  drawOrchard(c, { ...v, headline: 'YOUR SHADOW ARRIVES FIRST', headlineColor: '#241a2e',
    nearMiss: null, calls: v.calls.slice(0, 2) });
  c.fillStyle = 'rgba(20,14,36,0.45)'; c.fillRect(0, 120, W, 512);
  txt(c, 'YOUR SHADOW', W / 2, 252, 92, '#fff6e3', 'center');
  txt(c, 'ARRIVES FIRST', W / 2, 344, 92, '#ffca6a', 'center');
  txt(c, 'wardens read your shadow round corners — dash, douse, or wait, every move priced', W / 2, 408, 27, '#ffffff', 'center', 700);
  c.fillStyle = '#1e7a3c'; rr(c, W / 2 - 285, 446, 570, 62, 16); c.fill();
  c.strokeStyle = '#fff6e3'; c.lineWidth = 3; rr(c, W / 2 - 285, 446, 570, 62, 16); c.stroke();
  txt(c, '▶ CONTINUE — LEVEL 187/336 · $1,240', W / 2, 478, 28, '#ffffff', 'center');
  txt(c, '336 nights · 1,008 medals · 18 warden kinds · 18 cover kinds', W / 2, 548, 25, '#ffca6a', 'center');
  txt(c, 'WASD move · Shift dash · 1 dash −$50 · 2 douse −$70 · 3 wait −$96 · R retry', W / 2, 592, 23, '#ffffff', 'center', 700);
}
