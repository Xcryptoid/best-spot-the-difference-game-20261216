// Procedural prop drawing: every object in both panels is drawn here from
// simple shapes. No images, no external assets, all original art.

function rr(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.roundRect(x, y, w, h, r);
}
function circle(ctx, x, y, r, fill) {
  ctx.beginPath(); ctx.arc(x, y, r, 0, Math.PI * 2);
  ctx.fillStyle = fill; ctx.fill();
}
function shade(hex, f) {
  const n = parseInt(hex.slice(1), 16);
  const c = (v) => Math.max(0, Math.min(255, Math.round(v * f)));
  return `rgb(${c(n >> 16)},${c((n >> 8) & 255)},${c(n & 255)})`;
}

const DRAW = {
  lantern(ctx, it) {
    const s = it.s;
    ctx.strokeStyle = 'rgba(20,14,40,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(it.x, it.y - 34 * s); ctx.lineTo(it.x, it.y - 16 * s); ctx.stroke();
    const g = ctx.createRadialGradient(it.x, it.y, 2, it.x, it.y, 30 * s);
    g.addColorStop(0, 'rgba(255,240,190,.85)'); g.addColorStop(1, 'rgba(255,240,190,0)');
    ctx.fillStyle = g; ctx.beginPath(); ctx.arc(it.x, it.y, 30 * s, 0, Math.PI * 2); ctx.fill();
    ctx.beginPath(); ctx.ellipse(it.x, it.y, 17 * s, 20 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = it.color; ctx.fill();
    ctx.strokeStyle = shade(it.color.startsWith('#') ? it.color : '#888888', 0.65); ctx.lineWidth = 1.6;
    for (const k of [-0.6, -0.3, 0, 0.3, 0.6]) {
      ctx.beginPath(); ctx.ellipse(it.x, it.y, Math.abs(17 * k) * s + 1, 20 * s, 0, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.fillStyle = '#5a3a1a';
    ctx.fillRect(it.x - 7 * s, it.y - 24 * s, 14 * s, 5 * s);
    ctx.fillRect(it.x - 7 * s, it.y + 19 * s, 14 * s, 5 * s);
    ctx.strokeStyle = '#e8b23a'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(it.x, it.y + 24 * s); ctx.lineTo(it.x, it.y + 34 * s); ctx.stroke();
  },
  jar(ctx, it) {
    const s = it.s;
    rr(ctx, it.x - 15 * s, it.y - 20 * s, 30 * s, 42 * s, 7 * s);
    ctx.fillStyle = 'rgba(235,245,255,.88)'; ctx.fill();
    rr(ctx, it.x - 12 * s, it.y - 6 * s, 24 * s, 25 * s, 5 * s);
    ctx.fillStyle = it.color; ctx.fill();
    for (let i = 0; i < 5; i++) circle(ctx, it.x + ((i * 37) % 17 - 8) * s, it.y + (2 + (i * 13) % 14) * s, 3.4 * s, 'rgba(255,255,255,.55)');
    ctx.fillStyle = '#7a4a21'; ctx.fillRect(it.x - 16 * s, it.y - 26 * s, 32 * s, 8 * s);
  },
  bottle(ctx, it) {
    const s = it.s;
    ctx.fillStyle = it.color;
    rr(ctx, it.x - 11 * s, it.y - 8 * s, 22 * s, 32 * s, 6 * s); ctx.fill();
    ctx.fillRect(it.x - 5 * s, it.y - 26 * s, 10 * s, 20 * s);
    ctx.fillStyle = '#e8dcc0'; ctx.fillRect(it.x - 6 * s, it.y - 31 * s, 12 * s, 6 * s);
    ctx.fillStyle = 'rgba(255,255,255,.85)';
    rr(ctx, it.x - 8 * s, it.y + 2 * s, 16 * s, 13 * s, 3 * s); ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.5)'; ctx.fillRect(it.x - 8 * s, it.y - 4 * s, 4 * s, 24 * s);
  },
  book(ctx, it) {
    const s = it.s;
    rr(ctx, it.x - 14 * s, it.y - 26 * s, 28 * s, 52 * s, 3 * s);
    ctx.fillStyle = it.color; ctx.fill();
    ctx.fillStyle = 'rgba(255,255,255,.85)'; ctx.fillRect(it.x + 8 * s, it.y - 22 * s, 4 * s, 44 * s);
    ctx.fillStyle = 'rgba(0,0,0,.25)'; ctx.fillRect(it.x - 14 * s, it.y - 26 * s, 5 * s, 52 * s);
    ctx.fillStyle = '#ffe9a8';
    ctx.fillRect(it.x - 6 * s, it.y - 14 * s, 12 * s, 3 * s);
    ctx.fillRect(it.x - 6 * s, it.y + 8 * s, 12 * s, 3 * s);
  },
  sign(ctx, it) {
    const s = it.s, w = Math.max(84, (it.label?.length || 4) * 15) * s;
    ctx.strokeStyle = 'rgba(20,14,40,.6)'; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(it.x - w / 3, it.y - 34 * s); ctx.lineTo(it.x - w / 3, it.y - 18 * s);
    ctx.moveTo(it.x + w / 3, it.y - 34 * s); ctx.lineTo(it.x + w / 3, it.y - 18 * s);
    ctx.stroke();
    rr(ctx, it.x - w / 2, it.y - 19 * s, w, 38 * s, 9 * s);
    ctx.fillStyle = it.color; ctx.fill();
    ctx.strokeStyle = 'rgba(255,255,255,.75)'; ctx.lineWidth = 2; ctx.stroke();
    ctx.fillStyle = '#fff8e6';
    ctx.font = `800 ${19 * s}px system-ui, sans-serif`;
    ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
    ctx.fillText(it.label || '', it.x, it.y + 1);
  },
  cat(ctx, it) {
    const s = it.s;
    ctx.strokeStyle = it.color; ctx.lineWidth = 7 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(it.x + 18 * s, it.y + 16 * s);
    ctx.quadraticCurveTo(it.x + 38 * s, it.y + 8 * s, it.x + 34 * s, it.y - 16 * s); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(it.x, it.y + 8 * s, 24 * s, 17 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = it.color; ctx.fill();
    circle(ctx, it.x - 16 * s, it.y - 12 * s, 15 * s, it.color);
    for (const d of [-1, 1]) {
      ctx.beginPath();
      ctx.moveTo(it.x - 16 * s + d * 12 * s, it.y - 20 * s);
      ctx.lineTo(it.x - 16 * s + d * 6 * s, it.y - 34 * s);
      ctx.lineTo(it.x - 16 * s + d * 1 * s, it.y - 21 * s);
      ctx.closePath(); ctx.fillStyle = it.color; ctx.fill();
    }
    circle(ctx, it.x - 21 * s, it.y - 13 * s, 2.4 * s, '#221a33');
    circle(ctx, it.x - 11 * s, it.y - 13 * s, 2.4 * s, '#221a33');
    ctx.strokeStyle = 'rgba(34,26,51,.7)'; ctx.lineWidth = 1.6;
    ctx.beginPath(); ctx.arc(it.x - 16 * s, it.y - 7 * s, 4 * s, 0.15 * Math.PI, 0.85 * Math.PI); ctx.stroke();
    ctx.fillStyle = '#e8483f'; ctx.fillRect(it.x - 27 * s, it.y - 1 * s, 22 * s, 5 * s);
    circle(ctx, it.x - 16 * s, it.y + 6 * s, 4 * s, '#ffc93c');
  },
  balloon(ctx, it) {
    const s = it.s;
    ctx.strokeStyle = 'rgba(30,20,50,.65)'; ctx.lineWidth = 1.8;
    ctx.beginPath(); ctx.moveTo(it.x, it.y + 24 * s);
    ctx.quadraticCurveTo(it.x + 8 * s, it.y + 42 * s, it.x - 2 * s, it.y + 58 * s); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(it.x, it.y, 19 * s, 24 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = it.color; ctx.fill();
    ctx.beginPath(); ctx.ellipse(it.x - 7 * s, it.y - 9 * s, 6 * s, 10 * s, -0.4, 0, Math.PI * 2);
    ctx.fillStyle = 'rgba(255,255,255,.45)'; ctx.fill();
  },
  plant(ctx, it) {
    const s = it.s;
    ctx.strokeStyle = '#2e7d4f'; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
    for (const a of [-0.7, -0.35, 0, 0.35, 0.7]) {
      ctx.beginPath(); ctx.moveTo(it.x, it.y + 8 * s);
      ctx.quadraticCurveTo(it.x + Math.sin(a) * 20 * s, it.y - 12 * s, it.x + Math.sin(a) * 30 * s, it.y - 26 * s + Math.abs(a) * 14 * s);
      ctx.stroke();
      circle(ctx, it.x + Math.sin(a) * 30 * s, it.y - 28 * s + Math.abs(a) * 14 * s, 6.5 * s, it.color);
    }
    ctx.beginPath();
    ctx.moveTo(it.x - 16 * s, it.y + 6 * s); ctx.lineTo(it.x + 16 * s, it.y + 6 * s);
    ctx.lineTo(it.x + 12 * s, it.y + 30 * s); ctx.lineTo(it.x - 12 * s, it.y + 30 * s);
    ctx.closePath(); ctx.fillStyle = '#c96f3b'; ctx.fill();
    ctx.fillStyle = '#a8542a'; ctx.fillRect(it.x - 18 * s, it.y + 2 * s, 36 * s, 7 * s);
  },
  crate(ctx, it) {
    const s = it.s;
    rr(ctx, it.x - 26 * s, it.y - 20 * s, 52 * s, 44 * s, 3 * s);
    ctx.fillStyle = '#b07a45'; ctx.fill();
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 3 * s; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(it.x - 26 * s, it.y - 20 * s); ctx.lineTo(it.x + 26 * s, it.y + 24 * s);
    ctx.moveTo(it.x + 26 * s, it.y - 20 * s); ctx.lineTo(it.x - 26 * s, it.y + 24 * s);
    ctx.moveTo(it.x - 26 * s, it.y + 2 * s); ctx.lineTo(it.x + 26 * s, it.y + 2 * s);
    ctx.stroke();
    for (const [dx, c] of [[-14, '#e8483f'], [0, '#f59a23'], [14, '#3fae6a']])
      circle(ctx, it.x + dx * s, it.y - 24 * s, 9 * s, c);
  },
  cake(ctx, it) {
    const s = it.s;
    ctx.fillStyle = '#e8e2d4'; ctx.beginPath(); ctx.ellipse(it.x, it.y + 22 * s, 28 * s, 6 * s, 0, 0, Math.PI * 2); ctx.fill();
    rr(ctx, it.x - 24 * s, it.y - 2 * s, 48 * s, 24 * s, 4 * s);
    ctx.fillStyle = '#fff3d6'; ctx.fill();
    rr(ctx, it.x - 24 * s, it.y - 12 * s, 48 * s, 14 * s, 6 * s);
    ctx.fillStyle = it.color; ctx.fill();
    for (const dx of [-16, 0, 16]) circle(ctx, it.x + dx * s, it.y - 16 * s, 6 * s, '#e8483f');
    ctx.fillStyle = '#ffc93c'; ctx.fillRect(it.x - 2 * s, it.y - 32 * s, 4 * s, 12 * s);
    circle(ctx, it.x, it.y - 36 * s, 4.5 * s, '#ff9d2e');
  },
  clock(ctx, it) {
    const s = it.s, fast = it.label === 'fast';
    circle(ctx, it.x, it.y, 27 * s, '#5a3a1a');
    circle(ctx, it.x, it.y, 23 * s, '#fff8e6');
    for (let i = 0; i < 12; i++) {
      const a = i * Math.PI / 6;
      circle(ctx, it.x + Math.sin(a) * 18 * s, it.y - Math.cos(a) * 18 * s, 1.8 * s, '#5a3a1a');
    }
    const ha = fast ? 2.4 : 0.9, ma = fast ? 5.2 : 3.6;
    ctx.strokeStyle = '#2b2140'; ctx.lineCap = 'round';
    ctx.lineWidth = 4 * s;
    ctx.beginPath(); ctx.moveTo(it.x, it.y);
    ctx.lineTo(it.x + Math.sin(ha) * 12 * s, it.y - Math.cos(ha) * 12 * s); ctx.stroke();
    ctx.lineWidth = 3 * s;
    ctx.beginPath(); ctx.moveTo(it.x, it.y);
    ctx.lineTo(it.x + Math.sin(ma) * 18 * s, it.y - Math.cos(ma) * 18 * s); ctx.stroke();
    circle(ctx, it.x, it.y, 3 * s, '#e8483f');
  },
  umbrella(ctx, it) {
    const s = it.s;
    ctx.strokeStyle = '#5a3a1a'; ctx.lineWidth = 4 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.moveTo(it.x, it.y - 6 * s); ctx.lineTo(it.x, it.y + 34 * s); ctx.stroke();
    ctx.beginPath(); ctx.arc(it.x + 6 * s, it.y + 34 * s, 7 * s, 0, Math.PI); ctx.stroke();
    for (let i = 0; i < 4; i++) {
      ctx.beginPath();
      ctx.moveTo(it.x, it.y - 26 * s);
      ctx.arc(it.x, it.y - 4 * s, 34 * s, Math.PI + i * Math.PI / 4, Math.PI + (i + 1) * Math.PI / 4);
      ctx.closePath();
      ctx.fillStyle = i % 2 ? '#fff3d6' : it.color; ctx.fill();
    }
  },
  moon(ctx, it) {
    const s = it.s;
    circle(ctx, it.x, it.y, 26 * s, it.color);
    circle(ctx, it.x + 13 * s, it.y - 8 * s, 22 * s, 'rgba(38,32,84,1)');
    circle(ctx, it.x - 10 * s, it.y + 8 * s, 4 * s, 'rgba(180,150,80,.5)');
  },
  star(ctx, it) {
    const s = it.s;
    ctx.beginPath();
    for (let i = 0; i < 10; i++) {
      const a = -Math.PI / 2 + i * Math.PI / 5, r = (i % 2 ? 5 : 12) * s;
      const x = it.x + Math.cos(a) * r, y = it.y + Math.sin(a) * r;
      i ? ctx.lineTo(x, y) : ctx.moveTo(x, y);
    }
    ctx.closePath(); ctx.fillStyle = it.color; ctx.fill();
  },
  window(ctx, it) {
    const s = it.s;
    rr(ctx, it.x - 34 * s, it.y - 42 * s, 68 * s, 84 * s, 6 * s);
    ctx.fillStyle = it.color; ctx.fill();
    ctx.strokeStyle = '#7a4a21'; ctx.lineWidth = 6 * s; ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(it.x, it.y - 42 * s); ctx.lineTo(it.x, it.y + 42 * s);
    ctx.moveTo(it.x - 34 * s, it.y); ctx.lineTo(it.x + 34 * s, it.y);
    ctx.stroke();
    circle(ctx, it.x - 16 * s, it.y - 20 * s, 8 * s, 'rgba(255,201,60,.9)');
    ctx.fillStyle = '#e8483f';
    ctx.fillRect(it.x - 34 * s, it.y - 42 * s, 14 * s, 84 * s);
    ctx.fillRect(it.x + 20 * s, it.y - 42 * s, 14 * s, 84 * s);
  },
  flag(ctx, it) {
    const s = it.s;
    ctx.strokeStyle = 'rgba(20,14,40,.55)'; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(it.x - 30 * s, it.y - 26 * s); ctx.lineTo(it.x + 30 * s, it.y - 26 * s); ctx.stroke();
    ctx.beginPath();
    ctx.moveTo(it.x - 20 * s, it.y - 26 * s); ctx.lineTo(it.x + 20 * s, it.y - 26 * s);
    ctx.lineTo(it.x, it.y + 22 * s); ctx.closePath();
    ctx.fillStyle = it.color; ctx.fill();
    circle(ctx, it.x, it.y - 10 * s, 5 * s, 'rgba(255,255,255,.8)');
  },
  kettle(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.ellipse(it.x, it.y + 8 * s, 26 * s, 21 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = it.color; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(it.x + 20 * s, it.y); ctx.lineTo(it.x + 40 * s, it.y - 18 * s);
    ctx.lineTo(it.x + 30 * s, it.y + 8 * s); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = '#4a3a2a'; ctx.lineWidth = 5 * s; ctx.lineCap = 'round';
    ctx.beginPath(); ctx.arc(it.x, it.y - 8 * s, 20 * s, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke();
    circle(ctx, it.x, it.y - 16 * s, 6 * s, '#4a3a2a');
    ctx.fillStyle = 'rgba(255,255,255,.4)';
    ctx.beginPath(); ctx.ellipse(it.x - 10 * s, it.y + 2 * s, 6 * s, 12 * s, 0.3, 0, Math.PI * 2); ctx.fill();
  },
  gear(ctx, it) {
    const s = it.s;
    ctx.fillStyle = it.color;
    for (let i = 0; i < 8; i++) {
      ctx.save(); ctx.translate(it.x, it.y); ctx.rotate(i * Math.PI / 4);
      ctx.fillRect(-6 * s, -34 * s, 12 * s, 14 * s); ctx.restore();
    }
    circle(ctx, it.x, it.y, 26 * s, it.color);
    circle(ctx, it.x, it.y, 11 * s, '#3a2c50');
    circle(ctx, it.x, it.y, 5 * s, '#e8dcc0');
  },
  mushroom(ctx, it) {
    const s = it.s;
    ctx.fillStyle = '#fff3d6';
    rr(ctx, it.x - 9 * s, it.y - 2 * s, 18 * s, 28 * s, 6 * s); ctx.fill();
    ctx.beginPath(); ctx.arc(it.x, it.y, 27 * s, Math.PI, 0); ctx.closePath();
    ctx.fillStyle = it.color; ctx.fill();
    for (const [dx, dy] of [[-14, -12], [2, -20], [15, -9]])
      circle(ctx, it.x + dx * s, it.y + dy * s, 5 * s, 'rgba(255,255,255,.85)');
    ctx.beginPath();
    ctx.moveTo(it.x - 17 * s, it.y + 24 * s); ctx.lineTo(it.x + 17 * s, it.y + 24 * s);
    ctx.lineTo(it.x + 13 * s, it.y + 42 * s); ctx.lineTo(it.x - 13 * s, it.y + 42 * s);
    ctx.closePath(); ctx.fillStyle = '#c96f3b'; ctx.fill();
  },
  fish(ctx, it) {
    const s = it.s;
    ctx.beginPath(); ctx.ellipse(it.x, it.y, 28 * s, 15 * s, 0, 0, Math.PI * 2);
    ctx.fillStyle = it.color; ctx.fill();
    ctx.beginPath();
    ctx.moveTo(it.x + 24 * s, it.y); ctx.lineTo(it.x + 42 * s, it.y - 15 * s);
    ctx.lineTo(it.x + 42 * s, it.y + 15 * s); ctx.closePath(); ctx.fill();
    circle(ctx, it.x - 16 * s, it.y - 3 * s, 3.5 * s, '#221a33');
    ctx.strokeStyle = 'rgba(34,26,51,.45)'; ctx.lineWidth = 2.4 * s;
    ctx.beginPath(); ctx.arc(it.x - 4 * s, it.y, 11 * s, -1.1, 1.1); ctx.stroke();
    ctx.beginPath(); ctx.arc(it.x + 8 * s, it.y, 11 * s, -1.1, 1.1); ctx.stroke();
  },
};

export function drawProp(ctx, item) {
  const fn = DRAW[item.kind];
  if (fn) fn(ctx, item);
}
