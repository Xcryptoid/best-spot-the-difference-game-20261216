// Scene backgrounds and panel rendering. Both panels share this code; only
// the item list differs (see levels.js itemsForSide).
import { PANEL_W, PANEL_H, itemsForSide, diffCentre } from './levels.js';
import { drawProp } from './draw-props.js';

function sky(ctx, top, bottom) {
  const g = ctx.createLinearGradient(0, 0, 0, PANEL_H);
  g.addColorStop(0, top); g.addColorStop(1, bottom);
  ctx.fillStyle = g; ctx.fillRect(0, 0, PANEL_W, PANEL_H);
}
function buildings(ctx, base, colors) {
  const widths = [92, 78, 110, 84, 102, 88, 96];
  let x = -10;
  widths.forEach((w, i) => {
    const h = 150 + ((i * 53) % 90);
    ctx.fillStyle = colors[i % colors.length];
    ctx.fillRect(x, base - h, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 4, base - h); ctx.lineTo(x + w / 2, base - h - 30); ctx.lineTo(x + w + 4, base - h);
    ctx.closePath(); ctx.fillStyle = '#241b3d'; ctx.fill();
    ctx.fillStyle = 'rgba(255,214,120,.92)';
    for (let wy = base - h + 24; wy < base - 26; wy += 34)
      for (let wx = x + 14; wx < x + w - 16; wx += 28)
        if ((wx * 7 + wy * 13) % 5 !== 0) ctx.fillRect(wx, wy, 13, 17);
    x += w + 6;
  });
}
function stall(ctx, x, y, w, color) {
  ctx.fillStyle = '#6b4423'; ctx.fillRect(x, y, w, 14);
  ctx.fillRect(x + 6, y + 14, 10, 86); ctx.fillRect(x + w - 16, y + 14, 10, 86);
  for (let i = 0; i < 6; i++) {
    ctx.beginPath();
    ctx.moveTo(x - 8 + i * (w + 16) / 6, y - 34);
    ctx.lineTo(x - 8 + (i + 1) * (w + 16) / 6, y - 34);
    ctx.lineTo(x - 2 + (i + 1) * (w + 16) / 6, y - 2);
    ctx.lineTo(x - 2 + i * (w + 16) / 6, y - 2);
    ctx.closePath();
    ctx.fillStyle = i % 2 ? '#fff3d6' : color; ctx.fill();
  }
}
function shelf(ctx, y) {
  ctx.fillStyle = '#7a4a21'; ctx.fillRect(22, y, PANEL_W - 44, 10);
  ctx.fillStyle = '#5f3817'; ctx.fillRect(22, y + 10, PANEL_W - 44, 5);
  ctx.fillStyle = '#4a2c10';
  ctx.fillRect(40, y + 15, 10, 22); ctx.fillRect(PANEL_W - 50, y + 15, 10, 22);
}
function ground(ctx, y, color, stripe) {
  ctx.fillStyle = color; ctx.fillRect(0, y, PANEL_W, PANEL_H - y);
  ctx.fillStyle = stripe;
  for (let x = 0; x < PANEL_W; x += 60) ctx.fillRect(x, y, 30, 6);
  ctx.fillStyle = 'rgba(255,255,255,.10)';
  for (let x = 24; x < PANEL_W; x += 72) {
    ctx.beginPath(); ctx.ellipse(x, y + 34, 26, 7, 0, 0, Math.PI * 2); ctx.fill();
  }
}
function stringLights(ctx, y, sag) {
  ctx.strokeStyle = 'rgba(20,14,40,.6)'; ctx.lineWidth = 2.4;
  ctx.beginPath(); ctx.moveTo(16, y - 40);
  ctx.quadraticCurveTo(PANEL_W / 2, y + sag, PANEL_W - 16, y - 40); ctx.stroke();
}

const BACKGROUNDS = {
  market(ctx) {
    sky(ctx, '#262054', '#6d3b8a');
    buildings(ctx, 300, ['#3b2d63', '#46356e', '#33275a', '#4c3a75']);
    stringLights(ctx, 108, 66); stringLights(ctx, 168, 52);
    stall(ctx, 26, 344, 250, '#e8483f');
    stall(ctx, 324, 344, 250, '#1fa8a0');
    shelf(ctx, 340); shelf(ctx, 416);
    ground(ctx, 492, '#4a3260', '#5d4076');
  },
  workshop(ctx) {
    sky(ctx, '#4a3226', '#7a5230');
    ctx.fillStyle = 'rgba(0,0,0,.14)';
    for (let y = 30; y < 470; y += 46) ctx.fillRect(0, y, PANEL_W, 3);
    for (let x = 40; x < PANEL_W; x += 92) ctx.fillRect(x, 0, 3, 470);
    stringLights(ctx, 150, 44);
    shelf(ctx, 258); shelf(ctx, 338); shelf(ctx, 502);
    ctx.fillStyle = '#6b4423'; ctx.fillRect(18, 440, PANEL_W - 36, 16);
    ctx.fillStyle = '#54351b'; ctx.fillRect(18, 456, PANEL_W - 36, 64);
    ground(ctx, 492, '#54351b', '#6b4423');
  },
  festival(ctx) {
    sky(ctx, '#1d2a63', '#8a3b6e');
    buildings(ctx, 310, ['#2e3570', '#3a2d63', '#2a2f66', '#46356e']);
    stringLights(ctx, 96, 72); stringLights(ctx, 152, 56);
    stall(ctx, 26, 386, 250, '#ef6aa5');
    stall(ctx, 324, 386, 250, '#f59a23');
    shelf(ctx, 380); shelf(ctx, 456);
    ground(ctx, 498, '#3d2b5c', '#513a75');
  },
};

/** Draw one panel at (ox, oy). found = Set of difference ids already found. */
export function drawPanel(ctx, level, side, ox, oy, found, fx, now) {
  ctx.save();
  ctx.beginPath(); ctx.roundRect(ox, oy, PANEL_W, PANEL_H, 18); ctx.clip();
  ctx.translate(ox, oy);
  BACKGROUNDS[level.theme](ctx);
  const items = [...itemsForSide(level, side)].sort((a, b) => a.y - b.y);
  for (const item of items) drawProp(ctx, item);

  // Found markers: bold ring + check badge on BOTH panels.
  for (const diff of level.differences) {
    if (!found.has(diff.id)) continue;
    const c = diffCentre(level, diff);
    const pop = fx.pop[diff.id] ? Math.max(0, 1 - (now - fx.pop[diff.id]) / 420) : 0;
    const r = c.r + pop * 16;
    ctx.beginPath(); ctx.arc(c.x, c.y, r, 0, Math.PI * 2);
    ctx.strokeStyle = '#22e584'; ctx.lineWidth = 6; ctx.stroke();
    ctx.beginPath(); ctx.arc(c.x, c.y, r + 5, 0, Math.PI * 2);
    ctx.strokeStyle = 'rgba(255,255,255,.9)'; ctx.lineWidth = 2.4; ctx.stroke();
    ctx.beginPath(); ctx.arc(c.x + r * 0.72, c.y - r * 0.72, 13, 0, Math.PI * 2);
    ctx.fillStyle = '#22e584'; ctx.fill();
    ctx.strokeStyle = '#fff'; ctx.lineWidth = 3.4; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(c.x + r * 0.72 - 6, c.y - r * 0.72);
    ctx.lineTo(c.x + r * 0.72 - 1.5, c.y - r * 0.72 + 5);
    ctx.lineTo(c.x + r * 0.72 + 7, c.y - r * 0.72 - 6);
    ctx.stroke();
  }
  // Hint pulse on the hinted difference.
  if (fx.hint && now - fx.hint.at < 1800) {
    const diff = level.differences.find((d) => d.id === fx.hint.id);
    if (diff) {
      const c = diffCentre(level, diff);
      const pulse = 1 + Math.sin((now - fx.hint.at) / 130) * 0.16;
      ctx.beginPath(); ctx.arc(c.x, c.y, c.r * pulse + 12, 0, Math.PI * 2);
      ctx.strokeStyle = '#ffc93c'; ctx.lineWidth = 5;
      ctx.setLineDash([10, 8]); ctx.stroke(); ctx.setLineDash([]);
    }
  }
  // Wrong-click X flash on the clicked panel only.
  if (fx.wrong && fx.wrong.side === side && now - fx.wrong.at < 650) {
    const { x, y } = fx.wrong, a = 1 - (now - fx.wrong.at) / 650;
    ctx.strokeStyle = `rgba(255,64,64,${a})`; ctx.lineWidth = 8; ctx.lineCap = 'round';
    ctx.beginPath();
    ctx.moveTo(x - 18, y - 18); ctx.lineTo(x + 18, y + 18);
    ctx.moveTo(x + 18, y - 18); ctx.lineTo(x - 18, y + 18);
    ctx.stroke();
    ctx.beginPath(); ctx.arc(x, y, 30, 0, Math.PI * 2);
    ctx.strokeStyle = `rgba(255,64,64,${a * 0.7})`; ctx.lineWidth = 4; ctx.stroke();
  }
  ctx.restore();
  ctx.beginPath(); ctx.roundRect(ox, oy, PANEL_W, PANEL_H, 18);
  ctx.strokeStyle = 'rgba(255,255,255,.35)'; ctx.lineWidth = 3; ctx.stroke();
}
